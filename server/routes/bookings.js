import express from 'express';
import { Op } from 'sequelize';
import { body, validationResult } from 'express-validator';
import Booking from '../models/Booking.js';
import Hall from '../models/Hall.js';
import User from '../models/User.js';
import Availability from '../models/Availability.js';
import { auth, hallOwnerAuth } from '../middleware/auth.js';

const router = express.Router();

// Get logged-in customer's bookings
router.get('/', auth, async (req, res) => {
  try {
    const { status } = req.query;
    const where = { customerId: req.user.id };
    if (status) where.status = status;

    const bookings = await Booking.findAll({
      where,
      include: [
        {
          model: Hall,
          as: 'hall',
          attributes: ['id', 'name', 'village', 'city', 'district', 'price', 'capacity', 'images'],
          include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'phone', 'email'] }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({ bookings });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get bookings for logged-in hall owner's halls
router.get('/owner/requests', hallOwnerAuth, async (req, res) => {
  try {
    const hallWhere = req.user.role === 'admin' ? {} : { vendorId: req.user.id };
    const ownerHalls = await Hall.findAll({ where: hallWhere, attributes: ['id'] });
    const hallIds = ownerHalls.map((h) => h.id);

    if (hallIds.length === 0) {
      return res.json({ bookings: [] });
    }

    const bookings = await Booking.findAll({
      where: { hallId: { [Op.in]: hallIds } },
      include: [
        { model: Hall, as: 'hall', attributes: ['id', 'name', 'village', 'price', 'capacity'] },
        { model: User, as: 'customer', attributes: ['id', 'name', 'email', 'phone', 'village'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({ bookings });
  } catch (error) {
    console.error('Get owner bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Submit a new booking request (MUST start as 'pending', never auto-confirmed)
router.post('/', [
  auth,
  body('hallId').isInt({ min: 1 }).withMessage('Valid hall ID is required'),
  body('eventDate').notEmpty().withMessage('Event date is required'),
  body('numberOfGuests').isInt({ min: 1 }).withMessage('Number of guests must be at least 1'),
  body('contactName').notEmpty().withMessage('Contact name is required'),
  body('contactEmail').isEmail().withMessage('Valid contact email is required'),
  body('contactPhone').notEmpty().withMessage('Contact phone is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array(), message: errors.array()[0].msg });
    }

    const {
      hallId, eventDate, startTime, endTime, numberOfGuests,
      eventType, additionalServices, specialRequests,
      contactName, contactEmail, contactPhone, village, paymentMethod
    } = req.body;

    const hall = await Hall.findByPk(hallId);
    if (!hall || !hall.isActive) {
      return res.status(404).json({ message: 'Hall not found or inactive' });
    }

    if (parseInt(numberOfGuests, 10) > hall.capacity) {
      return res.status(400).json({ message: `Guest count exceeds hall capacity (${hall.capacity})` });
    }

    // Check owner-marked unavailability
    const unavailable = await Availability.findOne({
      where: {
        hallId: hall.id,
        date: eventDate,
        status: { [Op.in]: ['unavailable', 'booked'] }
      }
    });
    if (unavailable) {
      return res.status(400).json({ message: `Hall is unavailable on ${eventDate}: ${unavailable.note || 'Blocked by owner'}` });
    }

    // Check if an approved/confirmed booking already exists for this date
    const confirmedBooking = await Booking.findOne({
      where: {
        hallId: hall.id,
        eventDate,
        status: { [Op.in]: ['approved', 'confirmed'] }
      }
    });
    if (confirmedBooking) {
      return res.status(400).json({ message: 'This hall is already booked on the selected date' });
    }

    const booking = await Booking.create({
      hallId: hall.id,
      customerId: req.user.id,
      eventDate,
      startTime: startTime || '08:00',
      endTime: endTime || '22:00',
      numberOfGuests: parseInt(numberOfGuests, 10),
      eventType: eventType || 'wedding',
      additionalServices: additionalServices || [],
      specialRequests: specialRequests || '',
      totalAmount: parseFloat(hall.price),
      status: 'pending', // Strictly pending until Hall Owner approves
      paymentStatus: 'pending',
      paymentMethod: paymentMethod || 'cash',
      contactName,
      contactEmail,
      contactPhone,
      village: village || req.user.village || 'Haliyal'
    });

    res.status(201).json({
      message: 'Booking request submitted! Waiting for hall owner approval.',
      booking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Hall Owner: Approve booking request
router.put('/:id/approve', hallOwnerAuth, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [{ model: Hall, as: 'hall' }]
    });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (booking.hall.vendorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to approve this booking' });
    }

    await booking.update({
      status: 'approved',
      ownerNotes: req.body.ownerNotes || 'Approved by hall owner.'
    });

    // Mark date as booked in Availability
    const existingAvail = await Availability.findOne({
      where: { hallId: booking.hallId, date: booking.eventDate }
    });
    if (existingAvail) {
      await existingAvail.update({ status: 'booked', note: `Booked (#${booking.id})` });
    } else {
      await Availability.create({
        hallId: booking.hallId,
        date: booking.eventDate,
        status: 'booked',
        note: `Booked (#${booking.id})`,
        updatedById: req.user.id
      });
    }

    res.json({ message: 'Booking request approved!', booking });
  } catch (error) {
    console.error('Approve booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Hall Owner: Reject booking request
router.put('/:id/reject', hallOwnerAuth, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [{ model: Hall, as: 'hall' }]
    });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (booking.hall.vendorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to reject this booking' });
    }

    await booking.update({
      status: 'rejected',
      ownerNotes: req.body.ownerNotes || 'Rejected by hall owner.'
    });

    res.json({ message: 'Booking request rejected.', booking });
  } catch (error) {
    console.error('Reject booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Customer: Cancel booking
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (booking.customerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await booking.update({
      status: 'cancelled',
      cancellationReason: req.body.reason || 'Cancelled by customer',
      cancelledAt: new Date(),
      cancelledById: req.user.id
    });

    res.json({ message: 'Booking cancelled', booking });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

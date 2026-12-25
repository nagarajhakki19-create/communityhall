import express from 'express';
import { Op } from 'sequelize';
import { body, validationResult } from 'express-validator';
import Hall from '../models/Hall.js';
import User from '../models/User.js';
import Availability from '../models/Availability.js';
import Booking from '../models/Booking.js';
import { hallOwnerAuth } from '../middleware/auth.js';

const router = express.Router();

// Get all active halls with filtering
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 50,
      search,
      village,
      city,
      minCapacity,
      maxCapacity,
      minPrice,
      maxPrice,
      verifiedOnly
    } = req.query;

    const where = { isActive: true };

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { village: { [Op.like]: `%${search}%` } },
        { city: { [Op.like]: `%${search}%` } },
        { district: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }

    if (village) {
      where.village = { [Op.like]: `%${village}%` };
    }
    if (city) {
      where.city = { [Op.like]: `%${city}%` };
    }

    if (minCapacity || maxCapacity) {
      where.capacity = {};
      if (minCapacity) where.capacity[Op.gte] = parseInt(minCapacity, 10);
      if (maxCapacity) where.capacity[Op.lte] = parseInt(maxCapacity, 10);
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) where.price[Op.lte] = parseFloat(maxPrice);
    }

    if (verifiedOnly === 'true') {
      where.isVerified = true;
    }

    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);

    const { count, rows: halls } = await Hall.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'name', 'email', 'phone', 'village']
        }
      ],
      offset,
      limit: parseInt(limit, 10),
      order: [['isVerified', 'DESC'], ['createdAt', 'DESC']]
    });

    res.json({
      halls,
      pagination: {
        currentPage: parseInt(page, 10),
        totalPages: Math.ceil(count / parseInt(limit, 10)),
        totalHalls: count
      }
    });
  } catch (error) {
    console.error('Get halls error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get halls owned by logged-in hall owner
router.get('/owner/my-halls', hallOwnerAuth, async (req, res) => {
  try {
    const halls = await Hall.findAll({
      where: req.user.role === 'admin' ? {} : { vendorId: req.user.id },
      include: [{ model: Availability, as: 'availabilities' }],
      order: [['createdAt', 'DESC']]
    });
    res.json({ halls });
  } catch (error) {
    console.error('Get owner halls error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single hall with availability & booked dates
router.get('/:id', async (req, res) => {
  try {
    const hall = await Hall.findByPk(req.params.id, {
      include: [
        { model: User, as: 'owner', attributes: ['id', 'name', 'email', 'phone', 'village'] },
        { model: Availability, as: 'availabilities' }
      ]
    });

    if (!hall) {
      return res.status(404).json({ message: 'Hall not found' });
    }

    const activeBookings = await Booking.findAll({
      where: {
        hallId: hall.id,
        status: { [Op.in]: ['pending', 'approved', 'confirmed'] }
      },
      attributes: ['id', 'eventDate', 'status']
    });

    res.json({ hall, bookedDates: activeBookings });
  } catch (error) {
    console.error('Get hall error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Check hall availability for a specific date
router.get('/:id/check-availability', async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ message: 'Date query parameter is required' });
    }

    const blocked = await Availability.findOne({
      where: {
        hallId: req.params.id,
        date,
        status: { [Op.in]: ['unavailable', 'booked'] }
      }
    });

    const existingBooking = await Booking.findOne({
      where: {
        hallId: req.params.id,
        eventDate: date,
        status: { [Op.in]: ['approved', 'confirmed'] }
      }
    });

    const isAvailable = !blocked && !existingBooking;
    res.json({
      available: isAvailable,
      reason: blocked ? blocked.note || 'Marked unavailable by owner' : existingBooking ? 'Already booked for this date' : null
    });
  } catch (error) {
    console.error('Check availability error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Owner: Set or update availability for a date
router.post('/:id/availability', hallOwnerAuth, async (req, res) => {
  try {
    const hall = await Hall.findByPk(req.params.id);
    if (!hall) return res.status(404).json({ message: 'Hall not found' });

    if (hall.vendorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { date, status, note } = req.body;
    if (!date) return res.status(400).json({ message: 'Date is required' });

    const existing = await Availability.findOne({ where: { hallId: hall.id, date } });
    if (existing) {
      await existing.update({ status: status || 'unavailable', note: note || '', updatedById: req.user.id });
      return res.json({ message: 'Availability updated', availability: existing });
    }

    const availability = await Availability.create({
      hallId: hall.id,
      date,
      status: status || 'unavailable',
      note: note || '',
      updatedById: req.user.id
    });

    res.status(201).json({ message: 'Availability saved', availability });
  } catch (error) {
    console.error('Availability update error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new hall (Hall Owner / Admin)
router.post('/', [
  hallOwnerAuth,
  body('name').trim().isLength({ min: 2 }).withMessage('Hall name is required'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('village').notEmpty().withMessage('Village / location is required'),
  body('capacity').isInt({ min: 1 }).withMessage('Capacity must be at least 1'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be non-negative')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array(), message: errors.array()[0].msg });
    }

    const {
      name, description, address, village, city, taluk, district,
      capacity, price, pricePerHour, images, amenities,
      parking, catering, decoration, audioVisual, wifi, airConditioning, generatorBackup, diningHall
    } = req.body;

    const hall = await Hall.create({
      name,
      description,
      address: address || `${village}, ${district || 'Uttara Kannada'}`,
      village,
      city: city || village,
      taluk: taluk || village,
      district: district || 'Uttara Kannada',
      state: 'Karnataka',
      capacity: parseInt(capacity, 10),
      price: parseFloat(price),
      pricePerHour: pricePerHour ? parseFloat(pricePerHour) : null,
      images: Array.isArray(images) && images.length > 0
        ? images
        : ['https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80'],
      amenities: Array.isArray(amenities) ? amenities : [],
      parking: Boolean(parking),
      catering: Boolean(catering),
      decoration: Boolean(decoration),
      audioVisual: Boolean(audioVisual),
      wifi: Boolean(wifi),
      airConditioning: Boolean(airConditioning),
      generatorBackup: generatorBackup !== undefined ? Boolean(generatorBackup) : true,
      diningHall: diningHall !== undefined ? Boolean(diningHall) : true,
      vendorId: req.user.id,
      isVerified: false,
      verificationStatus: 'pending'
    });

    res.status(201).json({ message: 'Hall listing created and submitted for verification', hall });
  } catch (error) {
    console.error('Create hall error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update hall
router.put('/:id', hallOwnerAuth, async (req, res) => {
  try {
    const hall = await Hall.findByPk(req.params.id);
    if (!hall) return res.status(404).json({ message: 'Hall not found' });

    if (hall.vendorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this hall' });
    }

    await hall.update(req.body);
    res.json({ message: 'Hall updated successfully', hall });
  } catch (error) {
    console.error('Update hall error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete hall
router.delete('/:id', hallOwnerAuth, async (req, res) => {
  try {
    const hall = await Hall.findByPk(req.params.id);
    if (!hall) return res.status(404).json({ message: 'Hall not found' });

    if (hall.vendorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this hall' });
    }

    await hall.update({ isActive: false });
    res.json({ message: 'Hall listing removed' });
  } catch (error) {
    console.error('Delete hall error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

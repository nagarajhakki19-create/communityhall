import express from 'express';
import { body, validationResult } from 'express-validator';
import Enquiry from '../models/Enquiry.js';
import Provider from '../models/Provider.js';
import Service from '../models/Service.js';
import User from '../models/User.js';
import { auth, providerAuth } from '../middleware/auth.js';

const router = express.Router();

// Customer: Get my sent enquiries
router.get('/customer', auth, async (req, res) => {
  try {
    const enquiries = await Enquiry.findAll({
      where: { customerId: req.user.id },
      include: [
        { model: Provider, as: 'provider', attributes: ['id', 'businessName', 'village', 'phone', 'whatsapp', 'email', 'isVerified'] },
        { model: Service, as: 'service', attributes: ['id', 'title', 'category', 'price', 'pricingUnit'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json({ enquiries });
  } catch (error) {
    console.error('Get customer enquiries error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Provider: Get enquiries sent to my business
router.get('/provider', providerAuth, async (req, res) => {
  try {
    const provider = await Provider.findOne({ where: { userId: req.user.id } });
    if (!provider && req.user.role !== 'admin') {
      return res.json({ enquiries: [] });
    }

    const where = req.user.role === 'admin' ? {} : { providerId: provider.id };
    const enquiries = await Enquiry.findAll({
      where,
      include: [
        { model: User, as: 'customer', attributes: ['id', 'name', 'phone', 'email', 'village'] },
        { model: Service, as: 'service', attributes: ['id', 'title', 'category', 'price', 'pricingUnit'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json({ enquiries });
  } catch (error) {
    console.error('Get provider enquiries error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Customer: Send direct enquiry to a service provider (No broker!)
router.post('/', [
  auth,
  body('providerId').isInt({ min: 1 }).withMessage('Provider ID is required'),
  body('eventDate').notEmpty().withMessage('Event date is required'),
  body('message').trim().isLength({ min: 5 }).withMessage('Please enter an enquiry message')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array(), message: errors.array()[0].msg });
    }

    const {
      providerId, serviceId, hallId, category, eventDate,
      guestCount, pickupLocation, destinationLocation, message,
      customerPhone, customerEmail
    } = req.body;

    const provider = await Provider.findByPk(providerId);
    if (!provider) return res.status(404).json({ message: 'Provider not found' });

    const enquiry = await Enquiry.create({
      customerId: req.user.id,
      providerId: provider.id,
      serviceId: serviceId || null,
      hallId: hallId || null,
      category: category || 'general',
      eventDate,
      guestCount: guestCount ? parseInt(guestCount, 10) : null,
      pickupLocation: pickupLocation || null,
      destinationLocation: destinationLocation || null,
      message,
      customerPhone: customerPhone || req.user.phone || '',
      customerEmail: customerEmail || req.user.email,
      status: 'pending'
    });

    res.status(201).json({
      message: `Enquiry sent directly to ${provider.businessName}!`,
      enquiry
    });
  } catch (error) {
    console.error('Create enquiry error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Provider: Respond to customer enquiry
router.put('/:id/respond', providerAuth, async (req, res) => {
  try {
    const enquiry = await Enquiry.findByPk(req.params.id, {
      include: [{ model: Provider, as: 'provider' }]
    });
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });

    if (enquiry.provider.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { providerResponse, quotedPrice, status } = req.body;
    await enquiry.update({
      providerResponse: providerResponse || '',
      quotedPrice: quotedPrice ? parseFloat(quotedPrice) : enquiry.quotedPrice,
      status: status || 'responded',
      respondedAt: new Date()
    });

    res.json({ message: 'Response sent to customer', enquiry });
  } catch (error) {
    console.error('Respond enquiry error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

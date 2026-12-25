import express from 'express';
import { Op } from 'sequelize';
import { body, validationResult } from 'express-validator';
import Service from '../models/Service.js';
import Provider from '../models/Provider.js';
import { providerAuth } from '../middleware/auth.js';

const router = express.Router();

// Public: Browse services with filters (category, dietaryType, minPrice, maxPrice, minCapacity, village, search)
router.get('/', async (req, res) => {
  try {
    const {
      category,
      dietaryType,
      minPrice,
      maxPrice,
      minCapacity,
      village,
      search,
      availableOnly
    } = req.query;

    const where = { isActive: true };
    if (category) where.category = category;
    if (dietaryType && dietaryType !== 'all') where.dietaryType = dietaryType;
    if (availableOnly === 'true') where.isAvailable = true;

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) where.price[Op.lte] = parseFloat(maxPrice);
    }

    if (minCapacity) {
      where.passengerCapacity = { [Op.gte]: parseInt(minCapacity, 10) };
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
        { vehicleType: { [Op.like]: `%${search}%` } },
        { pickupAreas: { [Op.like]: `%${search}%` } },
        { destinationAreas: { [Op.like]: `%${search}%` } }
      ];
    }

    const providerWhere = { isActive: true };
    if (village) providerWhere.village = { [Op.like]: `%${village}%` };

    const services = await Service.findAll({
      where,
      include: [
        {
          model: Provider,
          as: 'provider',
          where: providerWhere,
          attributes: ['id', 'businessName', 'village', 'city', 'district', 'phone', 'whatsapp', 'email', 'isVerified', 'directContactAllowed', 'rating', 'yearsExperience']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({ services });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Provider: Get own services
router.get('/my', providerAuth, async (req, res) => {
  try {
    const provider = await Provider.findOne({ where: { userId: req.user.id } });
    if (!provider) return res.json({ services: [] });

    const services = await Service.findAll({
      where: { providerId: provider.id, isActive: true },
      order: [['createdAt', 'DESC']]
    });
    res.json({ services });
  } catch (error) {
    console.error('Get my services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Provider: Create service
router.post('/', [
  providerAuth,
  body('category').isIn(['catering', 'decoration', 'transportation']).withMessage('Invalid category'),
  body('title').trim().isLength({ min: 2 }).withMessage('Service title is required'),
  body('description').trim().isLength({ min: 5 }).withMessage('Description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be non-negative')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array(), message: errors.array()[0].msg });
    }

    let provider = await Provider.findOne({ where: { userId: req.user.id } });
    if (!provider) {
      provider = await Provider.create({
        userId: req.user.id,
        businessName: `${req.user.name} Services`,
        description: 'Local rural event service provider.',
        categories: [req.body.category],
        village: req.user.village || 'Haliyal',
        city: req.user.city || 'Haliyal',
        phone: req.user.phone || '+91 98000 00000',
        email: req.user.email
      });
    } else if (!provider.categories.includes(req.body.category)) {
      await provider.update({ categories: [...provider.categories, req.body.category] });
    }

    const service = await Service.create({
      providerId: provider.id,
      category: req.body.category,
      title: req.body.title,
      description: req.body.description,
      images: Array.isArray(req.body.images) && req.body.images.length > 0
        ? req.body.images
        : ['https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80'],
      pricingUnit: req.body.pricingUnit || 'per_package',
      price: parseFloat(req.body.price),
      inclusions: Array.isArray(req.body.inclusions) ? req.body.inclusions : [],
      dietaryType: req.body.dietaryType || 'na',
      vehicleType: req.body.vehicleType || null,
      passengerCapacity: req.body.passengerCapacity ? parseInt(req.body.passengerCapacity, 10) : null,
      pickupAreas: req.body.pickupAreas || null,
      destinationAreas: req.body.destinationAreas || null,
      isAvailable: req.body.isAvailable !== undefined ? Boolean(req.body.isAvailable) : true
    });

    res.status(201).json({ message: 'Service listing created', service });
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Provider: Update service
router.put('/:id', providerAuth, async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id, {
      include: [{ model: Provider, as: 'provider' }]
    });
    if (!service) return res.status(404).json({ message: 'Service not found' });

    if (service.provider.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await service.update(req.body);
    res.json({ message: 'Service updated', service });
  } catch (error) {
    console.error('Update service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Provider: Delete service
router.delete('/:id', providerAuth, async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id, {
      include: [{ model: Provider, as: 'provider' }]
    });
    if (!service) return res.status(404).json({ message: 'Service not found' });

    if (service.provider.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await service.update({ isActive: false });
    res.json({ message: 'Service deleted' });
  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

import express from 'express';
import { Op } from 'sequelize';
import Provider from '../models/Provider.js';
import Service from '../models/Service.js';
import User from '../models/User.js';
import { providerAuth } from '../middleware/auth.js';

const router = express.Router();

// Public: Browse all providers (with optional category, village, search, verifiedOnly)
router.get('/', async (req, res) => {
  try {
    const { category, village, search, verifiedOnly } = req.query;
    const where = { isActive: true };

    if (village) where.village = { [Op.like]: `%${village}%` };
    if (verifiedOnly === 'true') where.isVerified = true;
    if (search) {
      where[Op.or] = [
        { businessName: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
        { village: { [Op.like]: `%${search}%` } },
        { city: { [Op.like]: `%${search}%` } }
      ];
    }

    let providers = await Provider.findAll({
      where,
      include: [
        { model: Service, as: 'services', where: { isActive: true }, required: false },
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] }
      ],
      order: [['isVerified', 'DESC'], ['rating', 'DESC']]
    });

    if (category) {
      providers = providers.filter((p) => Array.isArray(p.categories) && p.categories.includes(category));
    }

    res.json({ providers });
  } catch (error) {
    console.error('Get providers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Provider: Get own profile and services
router.get('/me', providerAuth, async (req, res) => {
  try {
    let provider = await Provider.findOne({
      where: { userId: req.user.id },
      include: [{ model: Service, as: 'services', where: { isActive: true }, required: false }]
    });

    if (!provider) {
      provider = await Provider.create({
        userId: req.user.id,
        businessName: `${req.user.name} Services`,
        description: 'Local rural service provider on CommunityConnect.',
        categories: ['catering'],
        village: req.user.village || 'Haliyal',
        city: req.user.city || 'Haliyal',
        taluk: req.user.taluk || 'Haliyal',
        district: req.user.district || 'Uttara Kannada',
        phone: req.user.phone || '+91 98000 00000',
        email: req.user.email
      });
    }

    res.json({ provider });
  } catch (error) {
    console.error('Get my provider profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Provider: Update own business profile & categories
router.put('/me', providerAuth, async (req, res) => {
  try {
    let provider = await Provider.findOne({ where: { userId: req.user.id } });
    if (!provider) {
      provider = await Provider.create({
        userId: req.user.id,
        businessName: req.body.businessName || `${req.user.name} Services`,
        description: req.body.description || 'Local service provider',
        categories: req.body.categories || ['catering'],
        village: req.body.village || 'Haliyal',
        city: req.body.city || req.body.village || 'Haliyal',
        phone: req.body.phone || req.user.phone || ''
      });
    } else {
      await provider.update(req.body);
    }
    res.json({ message: 'Business profile updated', provider });
  } catch (error) {
    console.error('Update provider error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Public: Get single provider details
router.get('/:id', async (req, res) => {
  try {
    const provider = await Provider.findByPk(req.params.id, {
      include: [
        { model: Service, as: 'services', where: { isActive: true }, required: false },
        { model: User, as: 'user', attributes: ['id', 'name'] }
      ]
    });

    if (!provider) return res.status(404).json({ message: 'Provider not found' });
    res.json({ provider });
  } catch (error) {
    console.error('Get provider error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

import express from 'express';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import Provider from '../models/Provider.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();
const JWT_SECRET = () => process.env.JWT_SECRET || 'communityconnect_dev_jwt_secret_2026';

// Register user
router.post('/register', [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please enter a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['customer', 'hall_owner', 'service_provider', 'vendor']).withMessage('Invalid role')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array(), message: errors.array()[0].msg });
    }

    const { name, email, password, role, phone, village, taluk, district, businessName, categories, description } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(400).json({ message: 'An account with this email already exists' });
    }

    const normalizedRole = role === 'vendor' ? 'hall_owner' : role;

    const user = await User.create({
      name,
      email,
      password,
      role: normalizedRole,
      phone: phone || '',
      village: village || 'Haliyal',
      taluk: taluk || village || 'Haliyal',
      district: district || 'Uttara Kannada',
      city: village || 'Haliyal',
      state: 'Karnataka'
    });

    if (normalizedRole === 'service_provider') {
      await Provider.create({
        userId: user.id,
        businessName: businessName || `${name}'s Services`,
        description: description || 'Local rural event service provider on CommunityConnect.',
        categories: Array.isArray(categories) && categories.length > 0 ? categories : ['catering'],
        village: village || 'Haliyal',
        city: village || 'Haliyal',
        taluk: taluk || village || 'Haliyal',
        district: district || 'Uttara Kannada',
        phone: phone || '+91 98000 00000',
        email,
        whatsapp: phone || '',
        isVerified: false,
        verificationStatus: 'pending'
      });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET(), { expiresIn: '7d' });

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        village: user.village,
        district: user.district
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Login user
router.post('/login', [
  body('email').isEmail().normalizeEmail().withMessage('Please enter a valid email'),
  body('password').exists().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array(), message: errors.array()[0].msg });
    }

    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'Your account has been deactivated. Contact admin.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET(), { expiresIn: '7d' });

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role === 'vendor' ? 'hall_owner' : user.role,
        phone: user.phone,
        village: user.village,
        district: user.district
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const providerProfile = req.user.role === 'service_provider'
      ? await Provider.findOne({ where: { userId: req.user.id } })
      : null;

    res.json({
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role === 'vendor' ? 'hall_owner' : req.user.role,
        phone: req.user.phone,
        village: req.user.village,
        taluk: req.user.taluk,
        district: req.user.district,
        city: req.user.city,
        state: req.user.state,
        providerProfile
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, phone, village, taluk, district } = req.body;
    await req.user.update({
      name: name ?? req.user.name,
      phone: phone ?? req.user.phone,
      village: village ?? req.user.village,
      taluk: taluk ?? req.user.taluk,
      district: district ?? req.user.district,
      city: village ?? req.user.city
    });
    res.json({ message: 'Profile updated', user: req.user });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

import express from 'express';
import User from '../models/User.js';
import Hall from '../models/Hall.js';
import Provider from '../models/Provider.js';
import Booking from '../models/Booking.js';
import Enquiry from '../models/Enquiry.js';
import Report from '../models/Report.js';
import { auth, adminAuth } from '../middleware/auth.js';

const router = express.Router();

// Admin: Dashboard statistics & recent activity
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const [totalUsers, totalHalls, pendingHalls, totalProviders, pendingProviders, totalBookings, pendingBookings, totalEnquiries, openReports] = await Promise.all([
      User.count(),
      Hall.count({ where: { isActive: true } }),
      Hall.count({ where: { isActive: true, verificationStatus: 'pending' } }),
      Provider.count({ where: { isActive: true } }),
      Provider.count({ where: { isActive: true, verificationStatus: 'pending' } }),
      Booking.count(),
      Booking.count({ where: { status: 'pending' } }),
      Enquiry.count(),
      Report.count({ where: { status: 'open' } })
    ]);

    const recentBookings = await Booking.findAll({
      limit: 5,
      include: [
        { model: Hall, as: 'hall', attributes: ['name', 'village'] },
        { model: User, as: 'customer', attributes: ['name', 'email'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      stats: {
        totalUsers,
        totalHalls,
        pendingHalls,
        totalProviders,
        pendingProviders,
        totalBookings,
        pendingBookings,
        totalEnquiries,
        openReports
      },
      recentBookings
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: List all users
router.get('/users', adminAuth, async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']]
    });
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Toggle user active status
router.put('/users/:id/toggle', adminAuth, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.update({ isActive: !user.isActive });
    res.json({ message: 'User status updated', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: List all halls for verification
router.get('/halls', adminAuth, async (req, res) => {
  try {
    const halls = await Hall.findAll({
      where: { isActive: true },
      include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'email', 'phone'] }],
      order: [['isVerified', 'ASC'], ['createdAt', 'DESC']]
    });
    res.json({ halls });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Verify or reject hall
router.put('/halls/:id/verify', adminAuth, async (req, res) => {
  try {
    const hall = await Hall.findByPk(req.params.id);
    if (!hall) return res.status(404).json({ message: 'Hall not found' });

    const { status, reason } = req.body; // 'approved' or 'rejected'
    const isApproved = status === 'approved';
    await hall.update({
      isVerified: isApproved,
      verificationStatus: status || 'approved',
      rejectionReason: isApproved ? null : (reason || 'Did not meet verification criteria')
    });

    res.json({ message: `Hall ${isApproved ? 'verified' : 'rejected'} successfully`, hall });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: List all providers for verification
router.get('/providers', adminAuth, async (req, res) => {
  try {
    const providers = await Provider.findAll({
      where: { isActive: true },
      include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] }],
      order: [['isVerified', 'ASC'], ['createdAt', 'DESC']]
    });
    res.json({ providers });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Verify or reject provider
router.put('/providers/:id/verify', adminAuth, async (req, res) => {
  try {
    const provider = await Provider.findByPk(req.params.id);
    if (!provider) return res.status(404).json({ message: 'Provider not found' });

    const { status, reason } = req.body;
    const isApproved = status === 'approved';
    await provider.update({
      isVerified: isApproved,
      verificationStatus: status || 'approved',
      rejectionReason: isApproved ? null : (reason || 'Verification declined')
    });

    res.json({ message: `Provider ${isApproved ? 'verified' : 'rejected'} successfully`, provider });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: List all reports/complaints
router.get('/reports', adminAuth, async (req, res) => {
  try {
    const reports = await Report.findAll({
      include: [{ model: User, as: 'reporter', attributes: ['id', 'name', 'email', 'role'] }],
      order: [['createdAt', 'DESC']]
    });
    res.json({ reports });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Authenticated user: Submit complaint/report
router.post('/reports', auth, async (req, res) => {
  try {
    const { targetType, targetId, subject, description, category } = req.body;
    if (!subject || !description) {
      return res.status(400).json({ message: 'Subject and description are required' });
    }

    const report = await Report.create({
      reporterId: req.user.id,
      targetType: targetType || 'platform',
      targetId: targetId || null,
      subject,
      description,
      category: category || 'other',
      status: 'open'
    });

    res.status(201).json({ message: 'Complaint submitted to admin', report });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update/resolve report
router.put('/reports/:id', adminAuth, async (req, res) => {
  try {
    const report = await Report.findByPk(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });

    const { status, adminNotes } = req.body;
    await report.update({
      status: status || 'resolved',
      adminNotes: adminNotes ?? report.adminNotes,
      resolvedById: req.user.id,
      resolvedAt: new Date()
    });

    res.json({ message: 'Report updated', report });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

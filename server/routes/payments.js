import express from 'express';
import Booking from '../models/Booking.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Record offline / UPI / cash / demo payment for an approved booking
router.post('/confirm-offline', auth, async (req, res) => {
  try {
    const { bookingId, paymentMethod } = req.body;
    const booking = await Booking.findByPk(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    if (booking.customerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await booking.update({
      paymentStatus: 'paid',
      paymentMethod: paymentMethod || 'upi',
      status: booking.status === 'approved' ? 'confirmed' : booking.status
    });

    res.json({ message: 'Payment recorded successfully', booking });
  } catch (error) {
    console.error('Payment confirm error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

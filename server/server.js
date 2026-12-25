import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import sequelize, { testConnection, syncDatabase } from './config/database.js';

import './models/User.js';
import './models/Hall.js';
import './models/Availability.js';
import './models/Booking.js';
import './models/Provider.js';
import './models/Service.js';
import './models/Enquiry.js';
import './models/Report.js';

import { seedDatabaseIfEmpty } from './seed/seedData.js';

import authRoutes from './routes/auth.js';
import hallRoutes from './routes/halls.js';
import bookingRoutes from './routes/bookings.js';
import paymentRoutes from './routes/payments.js';
import providerRoutes from './routes/providers.js';
import serviceRoutes from './routes/services.js';
import enquiryRoutes from './routes/enquiries.js';
import adminRoutes from './routes/admin.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? [process.env.FRONTEND_URL, 'https://your-app.vercel.app', 'https://your-app.netlify.app']
    : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

const initializeDatabase = async () => {
  try {
    await testConnection();
    await syncDatabase();
    await seedDatabaseIfEmpty();
  } catch (error) {
    console.error('Database initialization error:', error);
  }
};

initializeDatabase();

app.use('/api/auth', authRoutes);
app.use('/api/halls', hallRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to CommunityConnect API — Rural Community Hall & Event Management System',
    version: '2.0.0',
    endpoints: {
      auth: '/api/auth',
      halls: '/api/halls',
      bookings: '/api/bookings',
      providers: '/api/providers',
      services: '/api/services',
      enquiries: '/api/enquiries',
      admin: '/api/admin',
      payments: '/api/payments'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 CommunityConnect Server running on port ${PORT}`);
});

process.on('SIGINT', async () => {
  await sequelize.close();
  process.exit(0);
});

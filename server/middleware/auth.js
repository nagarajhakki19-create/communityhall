import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const verifyTokenAndUser = async (req) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return { errorStatus: 401, errorMessage: 'No token, authorization denied' };
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'communityconnect_dev_jwt_secret_2026');
    const user = await User.findByPk(decoded.userId, {
      attributes: { exclude: ['password'] }
    });

    if (!user || !user.isActive) {
      return { errorStatus: 401, errorMessage: 'Account is inactive or token is invalid' };
    }

    return { user };
  } catch {
    return { errorStatus: 401, errorMessage: 'Token is not valid' };
  }
};

export const auth = async (req, res, next) => {
  const { user, errorStatus, errorMessage } = await verifyTokenAndUser(req);
  if (errorStatus) {
    return res.status(errorStatus).json({ message: errorMessage });
  }
  req.user = user;
  next();
};

export const adminAuth = async (req, res, next) => {
  const { user, errorStatus, errorMessage } = await verifyTokenAndUser(req);
  if (errorStatus) {
    return res.status(errorStatus).json({ message: errorMessage });
  }
  if (user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin only.' });
  }
  req.user = user;
  next();
};

export const hallOwnerAuth = async (req, res, next) => {
  const { user, errorStatus, errorMessage } = await verifyTokenAndUser(req);
  if (errorStatus) {
    return res.status(errorStatus).json({ message: errorMessage });
  }
  if (!['hall_owner', 'vendor', 'admin'].includes(user.role)) {
    return res.status(403).json({ message: 'Access denied. Hall Owner or Admin only.' });
  }
  req.user = user;
  next();
};

export const providerAuth = async (req, res, next) => {
  const { user, errorStatus, errorMessage } = await verifyTokenAndUser(req);
  if (errorStatus) {
    return res.status(errorStatus).json({ message: errorMessage });
  }
  if (!['service_provider', 'admin'].includes(user.role)) {
    return res.status(403).json({ message: 'Access denied. Service Provider or Admin only.' });
  }
  req.user = user;
  next();
};

export const vendorAuth = hallOwnerAuth;

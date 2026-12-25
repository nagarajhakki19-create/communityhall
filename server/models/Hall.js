import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import User from './User.js';

const Hall = sequelize.define('Hall', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false
  },
  village: {
    type: DataTypes.STRING,
    allowNull: false
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false
  },
  taluk: {
    type: DataTypes.STRING,
    allowNull: true
  },
  district: {
    type: DataTypes.STRING,
    defaultValue: 'Uttara Kannada'
  },
  state: {
    type: DataTypes.STRING,
    defaultValue: 'Karnataka'
  },
  zipCode: {
    type: DataTypes.STRING,
    allowNull: true
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1 }
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: { min: 0 }
  },
  pricePerHour: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  images: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  },
  amenities: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  },
  parking: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  catering: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  decoration: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  audioVisual: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  wifi: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  airConditioning: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  generatorBackup: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  diningHall: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  availability: {
    type: DataTypes.ENUM('available', 'booked', 'maintenance'),
    defaultValue: 'available'
  },
  vendorId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  verificationStatus: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending'
  },
  rejectionReason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  isSample: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'halls',
  timestamps: true
});

Hall.belongsTo(User, { foreignKey: 'vendorId', as: 'owner' });
User.hasMany(Hall, { foreignKey: 'vendorId', as: 'halls' });

export default Hall;

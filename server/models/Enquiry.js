import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import User from './User.js';
import Provider from './Provider.js';
import Service from './Service.js';
import Hall from './Hall.js';

const Enquiry = sequelize.define('Enquiry', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  customerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  providerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'providers',
      key: 'id'
    }
  },
  serviceId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'services',
      key: 'id'
    }
  },
  hallId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'halls',
      key: 'id'
    }
  },
  category: {
    type: DataTypes.ENUM('catering', 'decoration', 'transportation', 'general'),
    defaultValue: 'general'
  },
  eventDate: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  guestCount: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  pickupLocation: {
    type: DataTypes.STRING,
    allowNull: true
  },
  destinationLocation: {
    type: DataTypes.STRING,
    allowNull: true
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  customerPhone: {
    type: DataTypes.STRING,
    allowNull: true
  },
  customerEmail: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'responded', 'accepted', 'declined', 'closed'),
    defaultValue: 'pending'
  },
  providerResponse: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  quotedPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  respondedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'enquiries',
  timestamps: true
});

Enquiry.belongsTo(User, { foreignKey: 'customerId', as: 'customer' });
Enquiry.belongsTo(Provider, { foreignKey: 'providerId', as: 'provider' });
Enquiry.belongsTo(Service, { foreignKey: 'serviceId', as: 'service' });
Enquiry.belongsTo(Hall, { foreignKey: 'hallId', as: 'hall' });

User.hasMany(Enquiry, { foreignKey: 'customerId', as: 'enquiries' });
Provider.hasMany(Enquiry, { foreignKey: 'providerId', as: 'enquiries' });

export default Enquiry;

import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Provider from './Provider.js';

const Service = sequelize.define('Service', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  providerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'providers',
      key: 'id'
    }
  },
  category: {
    type: DataTypes.ENUM('catering', 'decoration', 'transportation'),
    allowNull: false
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  images: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  },
  pricingUnit: {
    type: DataTypes.ENUM('per_person', 'per_package', 'per_trip', 'per_day'),
    defaultValue: 'per_package'
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: { min: 0 }
  },
  inclusions: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  },
  dietaryType: {
    type: DataTypes.ENUM('veg', 'non_veg', 'both', 'na'),
    defaultValue: 'na'
  },
  vehicleType: {
    type: DataTypes.STRING,
    allowNull: true
  },
  passengerCapacity: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  pickupAreas: {
    type: DataTypes.STRING,
    allowNull: true
  },
  destinationAreas: {
    type: DataTypes.STRING,
    allowNull: true
  },
  isAvailable: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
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
  tableName: 'services',
  timestamps: true
});

Service.belongsTo(Provider, { foreignKey: 'providerId', as: 'provider' });
Provider.hasMany(Service, { foreignKey: 'providerId', as: 'services' });

export default Service;

import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Hall from './Hall.js';
import User from './User.js';

const Availability = sequelize.define('Availability', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  hallId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'halls',
      key: 'id'
    }
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('available', 'unavailable', 'booked'),
    defaultValue: 'unavailable'
  },
  note: {
    type: DataTypes.STRING,
    allowNull: true
  },
  updatedById: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'availabilities',
  timestamps: true
});

Availability.belongsTo(Hall, { foreignKey: 'hallId', as: 'hall' });
Hall.hasMany(Availability, { foreignKey: 'hallId', as: 'availabilities' });

export default Availability;

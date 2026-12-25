import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import User from './User.js';

const Report = sequelize.define('Report', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  reporterId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  targetType: {
    type: DataTypes.ENUM('hall', 'provider', 'booking', 'user', 'platform'),
    defaultValue: 'platform'
  },
  targetId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  category: {
    type: DataTypes.ENUM('pricing_issue', 'fake_listing', 'service_quality', 'broker_interference', 'other'),
    defaultValue: 'other'
  },
  status: {
    type: DataTypes.ENUM('open', 'investigating', 'resolved', 'dismissed'),
    defaultValue: 'open'
  },
  adminNotes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  resolvedById: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  resolvedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'reports',
  timestamps: true
});

Report.belongsTo(User, { foreignKey: 'reporterId', as: 'reporter' });
Report.belongsTo(User, { foreignKey: 'resolvedById', as: 'resolvedBy' });

export default Report;

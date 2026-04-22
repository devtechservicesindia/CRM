import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize.ts';

export class Customer extends Model {
  public id!: string;
  public name!: string;
  public email!: string;
  public phone!: string | null;
  public address!: string | null;
  public totalSpent!: number | null;
  public lastVisit!: string | null;
}

Customer.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    phone: {
      type: DataTypes.STRING
    },
    address: {
      type: DataTypes.STRING
    },
    totalSpent: {
      type: DataTypes.FLOAT,
      defaultValue: 0
    },
    lastVisit: {
      type: DataTypes.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    tableName: 'customers',
    timestamps: true,
    paranoid: true
  }
);

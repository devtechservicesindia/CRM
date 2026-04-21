import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize.ts';

// Utility type for making certain attributes optional
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// 1. Attributes
interface CustomerAttributes {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2. Creation attributes
interface CustomerCreationAttributes extends Optional<
  CustomerAttributes,
  'id' | 'phone' | 'address' | 'createdAt' | 'updatedAt'
> {}

// 3. Model class
export class Customer
  extends Model<CustomerAttributes, CustomerCreationAttributes>
  implements CustomerAttributes
{
  public id!: string;
  public name!: string;
  public email!: string;
  public phone!: string | null;
  public address!: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// 4. Init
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
      unique: true,
      validate: {
        isEmail: true // good to add validation
      }
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true
    },
    address: {
      type: DataTypes.STRING,
      allowNull: true
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  },
  {
    sequelize,
    tableName: 'customers',
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  }
);

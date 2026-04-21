import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize.ts';

// Utility type for making certain attributes optional
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// 1. Define attributes
interface UserAttributes {
  id: number;
  name: string;
  email: string;
  password: string;
  refreshToken?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2. Define creation attributes
interface UserCreationAttributes extends Optional<
  UserAttributes,
  'id' | 'refreshToken' | 'createdAt' | 'updatedAt'
> {}

// 3. Model class
export class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  public id!: number;
  public name!: string;
  public email!: string;
  public password!: string;
  public refreshToken!: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// 4. Init
User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true // ⚠️ important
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
        isEmail: true
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    refreshToken: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW
    }
  },
  {
    sequelize,
    tableName: 'users',
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  }
);

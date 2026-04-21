import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize.ts';

// Utility type for making certain attributes optional
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// 1. Define attributes
interface StationAttributes {
  id: string;
  name: string;
  location?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2. Define creation attributes
interface StationCreationAttributes extends Optional<
  StationAttributes,
  'id' | 'location' | 'createdAt' | 'updatedAt'
> {}

// 3. Extend Model
export class Station
  extends Model<StationAttributes, StationCreationAttributes>
  implements StationAttributes
{
  public id!: string;
  public name!: string;
  public location!: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// 4. Initialize model
Station.init(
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
    location: {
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
    tableName: 'stations',
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  }
);

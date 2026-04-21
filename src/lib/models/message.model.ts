import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize.ts';

// Utility type for making certain attributes optional
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// 1. Attributes
interface MessageAttributes {
  id: string;
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2. Creation attributes
interface MessageCreationAttributes extends Optional<
  MessageAttributes,
  'id' | 'createdAt' | 'updatedAt'
> {}

// 3. Model class
export class Message
  extends Model<MessageAttributes, MessageCreationAttributes>
  implements MessageAttributes
{
  public id!: string;
  public content!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// 4. Init
Message.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false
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
    tableName: 'messages',
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  }
);

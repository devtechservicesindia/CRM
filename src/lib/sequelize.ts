import 'pg';
import dotenv from 'dotenv';
import { Sequelize } from 'sequelize';
// import { loadModels } from './load-model.ts';
// import './models/customer.model.ts';
// import './models/message.model.ts';
// import './models/station.model.ts';
// import './models/user.model.ts';
// import './models/index.ts';

dotenv.config({ path: '.env.local' });

const databaseUrl: string | undefined = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL must be defined in .env.local or .env');
}

// 🔥 Extend global type
declare global {
  // eslint-disable-next-line no-var
  var sequelize: Sequelize | undefined;
}

// 🌍 global cache (for dev / hot reload)
const globalForSequelize = global as typeof globalThis & {
  sequelize?: Sequelize;
};

export const sequelize: Sequelize =
  globalForSequelize.sequelize ||
  new Sequelize(databaseUrl, {
    dialect: 'postgres',
    logging: false
  });

if (process.env.NODE_ENV !== 'production') {
  globalForSequelize.sequelize = sequelize;
}

let initialized: boolean = false;

export const initDatabase = async (): Promise<void> => {
  if (!initialized) {
    await sequelize.authenticate();
    // await loadModels();
    await import('./models/index.ts');
    await sequelize.sync();

    console.log('✅ Database synced');
    initialized = true;
  }
};

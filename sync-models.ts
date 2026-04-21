import { initDatabase } from './src/lib/sequelize.ts';

async function syncModels() {
  try {
    await initDatabase();

    process.exit(0);
  } catch (error) {
    console.error('❌ Error syncing models:', error);
    process.exit(1);
  }
}

syncModels();

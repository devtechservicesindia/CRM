import { initDatabase } from './src/lib/sequelize';

async function main() {
  try {
    await initDatabase();
    console.log('Database synced successfully!');
  } catch (error) {
    console.error('Error syncing database:', error);
  }
}

main();

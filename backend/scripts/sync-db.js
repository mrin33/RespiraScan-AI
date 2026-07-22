import dotenv from 'dotenv';
dotenv.config();

import sequelize from '../db.js';

console.log('Syncing database...');

sequelize.sync({ force: false, alter: true })
  .then(() => {
    console.log('✅ Database tables created successfully!');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Failed to sync database:', err);
    process.exit(1);
  });
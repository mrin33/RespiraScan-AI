import dotenv from 'dotenv';
import { Sequelize } from 'sequelize';

dotenv.config();

const { DB_HOST, DB_USER, DB_PASS, DB_NAME } = process.env;

console.log("Attempting to connect with:");
console.log("DB_HOST:", DB_HOST);
console.log("DB_USER:", DB_USER);
console.log("DB_PASS:", DB_PASS);
console.log("DB_NAME:", DB_NAME);

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  dialect: "postgres",
  logging: console.log,
});

// Test connection
sequelize.authenticate()
  .then(() => {
    console.log('✅ Connection has been established successfully.');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Unable to connect to the database:', err);
    process.exit(1);
  });
  
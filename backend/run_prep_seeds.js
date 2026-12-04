const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const { connectDB } = require('./config/db');
const { seedCompanies } = require('./services/seedCompanies');
const { seedRoles } = require('./services/seedRoles');
const mongoose = require('mongoose');

async function run() {
  try {
    console.log('Connecting to database...');
    const conn = await connectDB();
    if (!conn) {
      throw new Error('Database connection failed');
    }
    console.log('Running company seeds...');
    const compResult = await seedCompanies(true);
    console.log('Company seed result:', compResult);

    console.log('Running role seeds...');
    const roleResult = await seedRoles(true);
    console.log('Role seed result:', roleResult);

    console.log('All Role & Company seeds completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

run();

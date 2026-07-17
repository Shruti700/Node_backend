import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();
// Use environment variables for security (recommended)
const pool = new Pool({
  user: process.env.PGUSER || 'your_username',
  host: process.env.PGHOST || 'localhost',
  database: process.env.PGDATABASE || 'your_database',
  password: process.env.PGPASSWORD || 'your_password',
  port: process.env.PGPORT || 5432,
  ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : false
});
console.log(pool.options); // Log the pool options to verify the configuration

async function connectDB() {
  // Database connection logic here
  try {
    const client = await pool.connect();
    console.log('✅ Connected to PostgreSQL successfully!');
    client.release();
  } catch (err) {
    console.error('❌ PostgreSQL connection error:', err.message);
    process.exit(1); // Exit if connection fails
  }

}
export default connectDB;
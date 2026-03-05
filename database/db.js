import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Loading .env from backend folder
dotenv.config({ path: path.resolve(__dirname, '../backend/.env') });

const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

/**
 * Tests the PostgreSQL connection
 */
export const testConnection = async () => {
    try {
        await pool.query('SELECT NOW()');
        console.log('PostgreSQL connected');
    } catch (err) {
        console.error('PostgreSQL connection error:', err.message);
    }
};

export default pool;

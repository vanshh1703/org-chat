import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../backend/.env') });

const { Pool } = pg;
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

async function applyUpdate() {
    try {
        const sql = fs.readFileSync(path.join(__dirname, 'milestone6_db_update.sql'), 'utf-8');
        await pool.query(sql);
        console.log('Milestone 6 Database Schema Updated Successfully!');
    } catch (err) {
        console.error('Error applying milestone 6 database updates:', err);
    } finally {
        await pool.end();
    }
}

applyUpdate();

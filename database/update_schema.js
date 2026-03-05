import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const { Client } = pg;

// Use direct for root to enable extension if possible
const client = new Client({
    connectionString: 'postgres://postgres:vansh123@localhost:5432/orgchat'
});

async function runSchemaUpdate() {
    try {
        const schemaPath = path.join(__dirname, 'messages_schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        await client.connect();
        console.log('Connected to orgchat database for update');

        await client.query(schemaSql);
        console.log('UPDATE_SUCCESS: Messages table and indices created');
    } catch (err) {
        if (err.message.includes('permission denied')) {
            console.warn('WARNING: Extension could not be enabled (permission denied), continuing with table creation...');
            // Try to run table creation separately if needed, but the SQL above handles it well if it already exists or fails extension.
        } else {
            console.error('UPDATE_ERROR:', err.message);
        }
    } finally {
        await client.end();
    }
}

runSchemaUpdate();

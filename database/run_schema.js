import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const { Client } = pg;

const client = new Client({
    connectionString: 'postgres://postgres:vansh123@localhost:5432/orgchat'
});

async function runSchema() {
    try {
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        await client.connect();
        console.log('Connected to orgchat database');

        await client.query(schemaSql);
        console.log('SCHEMA_SUCCESS: Tables created successfully');
    } catch (err) {
        console.error('SCHEMA_ERROR:', err.message);
    } finally {
        await client.end();
    }
}

runSchema();

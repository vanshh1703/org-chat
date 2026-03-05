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

async function runMilestone5Update() {
    try {
        const schemaPath = path.join(__dirname, 'milestone5_db_update.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        await client.connect();
        console.log('Connected to orgchat database for Milestone 5 update');

        await client.query(schemaSql);
        console.log('UPDATE_SUCCESS: Milestone 5 DB updates applied (Channels, Tasks, Notifications, Reactions)');
    } catch (err) {
        console.error('UPDATE_ERROR:', err.message);
    } finally {
        await client.end();
    }
}

runMilestone5Update();

import pg from 'pg';
const { Client } = pg;

const client = new Client({
    connectionString: 'postgres://postgres:vansh123@localhost:5432/postgres'
});

async function check() {
    try {
        await client.connect();
        const res = await client.query("SELECT 1 FROM pg_database WHERE datname='orgchat'");
        if (res.rowCount > 0) {
            console.log('DATABASE_EXISTS');
        } else {
            console.log('DATABASE_MISSING');
        }
    } catch (err) {
        console.error('ERROR_CHECKING:', err.message);
    } finally {
        await client.end();
    }
}

check();

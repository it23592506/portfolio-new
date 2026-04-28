const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
require('dotenv').config({ path: path.resolve(__dirname, '../backend/.env') });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error('DATABASE_URL is required.');
  process.exit(1);
}

async function runSqlFile(client, filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  await client.query(sql);
}

async function main() {
  const mode = process.argv.includes('--seed') ? 'seed' : 'migrate';
  const client = new Client({ connectionString: databaseUrl });

  await client.connect();

  try {
    if (mode === 'migrate') {
      await runSqlFile(client, path.resolve(__dirname, 'schema.sql'));
      console.log('Schema migration completed successfully.');
    } else {
      await runSqlFile(client, path.resolve(__dirname, 'seed.sql'));
      console.log('Seed data loaded successfully.');
    }
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error('Database migration failed:', error.message);
  process.exit(1);
});
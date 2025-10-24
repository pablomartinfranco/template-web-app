import { drizzle } from 'drizzle-orm/pglite';
import { PGlite } from '@electric-sql/pglite';
// import { migrate } from 'drizzle-orm/pglite/migrator';

// Import your table schema and sample data
import { todosTable } from '../features/todos.schema';
import sampleData from './sample-data.json';

// This async function initializes our in-memory PostgreSQL database.
async function createInMemoryDb() {
  console.info('🌱 Setting up in-memory PGlite database...');

  // 1. Create a new in-memory PGlite instance.
  const pglite = new PGlite();

  // It's good practice to wait for it to be ready.
  await pglite.waitReady;

  // 2. Create the Drizzle client.
  const db = drizzle(pglite);

  console.info('Running initial schema setup...');
  // 3. Create the 'todos' table using a raw query.
  // PGlite supports the same SQL as PostgreSQL.
  await pglite.query(`
    CREATE TABLE IF NOT EXISTS "todos" (
      "id" SERIAL PRIMARY KEY,
      "text" TEXT NOT NULL,
      "completed" BOOLEAN DEFAULT false
    );
  `);
  console.info('✅ "todos" table created.');

  // 4. Seed the table from the JSON file.
  try {
    await db.insert(todosTable).values(sampleData.todos);
    console.info(`✅ Seeded ${sampleData.todos.length} todos from sample-data`);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }

  console.info('🚀 In-memory PGlite database is ready.');
  return db;
}

// 5. Export a promise that resolves to the fully initialized DB client.
export const dbPromise = createInMemoryDb();

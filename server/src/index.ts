import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { serve } from '@hono/node-server';
import { trpcServer } from '@hono/trpc-server';
import { debugLogger } from './helpers/logger';
import { createContext } from './helpers/trpc';
import { trpcRouter, restRouter } from './router';
// import dotenv from 'dotenv';
// import path from 'path';
// import { fileURLToPath } from 'url';
// dotenv.config({ path: path.resolve(__dirname, '../../../.env.development') });

const app = new Hono();

// --- Middleware ---
app.use('*', logger());
app.use('*', debugLogger(false));
app.use('/trpc/*', trpcServer({ router: trpcRouter, createContext }));

// --- REST Routes ---
app.route('/', restRouter);

// --- Start Server ---
const port = Number(process.env.PORT) || 4000;
if (!port) throw new Error('PORT is not defined or invalid');

serve({ fetch: app.fetch, port }, () => {
  console.info(`Server running on http://localhost:${port}`);
});

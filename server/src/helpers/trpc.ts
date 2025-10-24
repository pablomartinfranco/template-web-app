import { initTRPC } from '@trpc/server';
import type { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch';
import { dbPromise } from '../dbase/pglite-client';

/**
 * 1. CONTEXT
 *
 * This is the context that is available to all of your tRPC procedures.
 * It's created for every request.
 */
export async function createContext({
  req,
  resHeaders,
}: FetchCreateContextFnOptions) {
  // We await the dbPromise to ensure the database is ready.
  // This will resolve instantly after the first time.
  const db = await dbPromise;

  // You can add other things to the context here, like user session, etc.
  // For now, we'll just provide the database client.
  return { db, req, resHeaders };
}

// Infer the type of the context from the createContext function.
// This ensures your procedures are fully type-safe.
type Context = Awaited<ReturnType<typeof createContext>>;

/**
 * 2. INITIALIZATION
 *
 * This is where the tRPC API is initialized, connecting the context type
 * with the tRPC builder.
 */
const t = initTRPC.context<Context>().create();

/**
 * 3. EXPORTS
 *
 * We export the building blocks of a tRPC API.
 * These will be used to create our routers and procedures.
 */

// Base router and procedure helpers
export const router = t.router;
// export const procedure = t.procedure;

// We can also create a reusable "public" procedure.
// Any new routers can be built with this, and if you add auth later,
// you can create a "protectedProcedure" here as well.
export const publicProcedure = t.procedure;

import { Hono } from 'hono';
import { router, publicProcedure } from './helpers/trpc';
import { todosTrpcRouter, todosRestRouter } from './features/todos.router';

// --- tRPC Router ---
export const trpcRouter = router({
  health: publicProcedure.query(() => 'ok'),
  todos: todosTrpcRouter,
});
export type TrpcRouter = typeof trpcRouter;
export type TodosTrpcRouter = typeof todosTrpcRouter;

// --- REST Router ---
export const restRouter = new Hono();
restRouter.basePath('/api');
restRouter.get('/', (c) => c.text('Hello from server!'));
restRouter.get('/health', (c) => c.json({ status: 'ok' }));
restRouter.route('/todos', todosRestRouter);
export type RestRouter = typeof restRouter;

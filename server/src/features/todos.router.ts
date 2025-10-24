import { router, publicProcedure } from '../helpers/trpc';
import { Hono } from 'hono';
import { todosService } from './todos.service';
import { createTodoSchema } from './todos.schema';

// --- tRPC Router ---
// This is for your type-safe client-server communication
export const todosTrpcRouter = router({
  // Procedure to get all todos
  getAll: publicProcedure.query(async ({ ctx, input }) => {
    const req = await ctx.req.text();
    console.info('Fetching all todos', input, req);
    return await todosService.getAll();
  }),

  // Procedure to create a todo
  create: publicProcedure
    .input(createTodoSchema) // Zod schema for input validation!
    .mutation(async ({ ctx, input }) => {
      const req = await ctx.req.text();
      console.info('Creating todo:', input, req);
      return await todosService.create(input);
    }),
});

// --- REST Router (Hono) ---
// This is for external services, webhooks, or non-tRPC clients
export const todosRestRouter = new Hono();

todosRestRouter.get('/', async (ctx) => {
  const todos = await todosService.getAll();
  return ctx.json(todos);
});

todosRestRouter.post('/', async (ctx) => {
  try {
    const body = await ctx.req.json<string>();
    const validatedInput = createTodoSchema.parse(body); // Zod validation!
    const newTodo = await todosService.create(validatedInput);
    return ctx.json(newTodo, 201);
  } catch (error) {
    console.error('Error creating todo:', error);
    return ctx.json({ message: 'Invalid input' }, 400);
  }
});

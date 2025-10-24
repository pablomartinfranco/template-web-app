import { pgTable, serial, text, boolean } from 'drizzle-orm/pg-core';
import { z } from 'zod';

// Drizzle schema for the 'todos' table in the database
export const todosTable = pgTable('todos', {
  id: serial('id').primaryKey(),
  text: text('text').notNull(),
  completed: boolean('completed').default(false).notNull(),
});

// Base schema for a single Todo item
export const todoSchema = z.object({
  id: z.string(), // IDs are strings in our schema
  text: z.string().min(1, { message: 'Todo text cannot be empty.' }),
  completed: z.boolean(),
});

// Schema for creating a new Todo (omits id and completed)
export const createTodoSchema = todoSchema.pick({ text: true });

// TypeScript types inferred from our Zod schemas
export type Todo = z.infer<typeof todoSchema>;
export type CreateTodoInput = z.infer<typeof createTodoSchema>;

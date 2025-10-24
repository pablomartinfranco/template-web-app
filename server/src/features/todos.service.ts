import { dbPromise } from '../dbase/pglite-client';
import { todosTable } from './todos.schema';
import type { CreateTodoInput, Todo } from './todos.schema';

async function getAll(): Promise<Todo[]> {
  const db = await dbPromise; // Await the DB client to be ready
  console.info('Executing Drizzle query (PGlite): getAll');

  const result = await db.select().from(todosTable).orderBy(todosTable.id);

  // Ensure the ID is a string to match the shared Zod schema
  return result.map((todo) => ({ ...todo, id: String(todo.id) }));
}

async function create(input: CreateTodoInput): Promise<Todo> {
  const db = await dbPromise; // Await the DB client
  console.info('Executing Drizzle query (PGlite): create');

  // 1. Use .returning() to get the inserted row back in a single query!
  const newTodos = await db.insert(todosTable).values(input).returning();

  if (newTodos.length === 0) {
    throw new Error('Failed to create todo.');
  }

  const newTodo = newTodos[0];

  // 2. The code is cleaner, more efficient, and safer.
  return { ...newTodo, id: String(newTodo.id) };
}

export const todosService = { getAll, create };

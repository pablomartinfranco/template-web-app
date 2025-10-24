import React, { memo, useCallback, useMemo } from 'react';
import type { FormEvent } from 'react';
import { trpc } from '../services/trpc';
import type { Todo } from '@app/server/src/features/todos.schema';

// Memoize individual todo items (prevents re-renders)
const TodoItem = memo(({ todo }: { todo: Todo }) => (
  <li style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
    {todo.text}
  </li>
));

TodoItem.displayName = 'TodoItem';

export const TodoList = () => {
  const todosQuery = trpc.todos.getAll.useQuery();
  const createTodoMutation = trpc.todos.create.useMutation({
    onSuccess: () => todosQuery.refetch(),
  });

  // useCallback prevents function recreation (stable reference)
  const handleCreateTodo = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const text = (formData.get('text') as string).trim();
      if (text) {
        createTodoMutation.mutate({ text });
        event.currentTarget.reset();
      }
    },
    [createTodoMutation]
  );

  // useMemo for derived/expensive computations
  const sortedTodos = useMemo(
    () =>
      todosQuery.data?.sort(
        (a: Todo, b: Todo) => Number(a.completed) - Number(b.completed)
      ) ?? [],
    [todosQuery.data]
  );

  if (todosQuery.isLoading) return <div>Loading...</div>;
  if (todosQuery.error) return <div>Error: {todosQuery.error.message}</div>;

  return (
    <div>
      <h2>Todos ({sortedTodos.length})</h2>
      <ul>
        {sortedTodos.map((todo: Todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
      <form onSubmit={handleCreateTodo}>
        <input name="text" placeholder="New Todo" required />
        <button type="submit" disabled={createTodoMutation.isPending}>
          {createTodoMutation.isPending ? 'Adding...' : 'Add Todo'}
        </button>
      </form>
    </div>
  );
};

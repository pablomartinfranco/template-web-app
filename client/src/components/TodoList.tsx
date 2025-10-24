import type { FormEvent } from 'react';
import { trpc } from '../services/trpc';
import type { Todo } from '@app/server/src/features/todos.schema';

// Simple presentational components
const LoadingState = () => <div>Loading...</div>;
const ErrorState = ({ message }: { message: string }) => <div>Error: {message}</div>;
const EmptyState = () => <div>No todos yet. Add one!</div>;

// Use a simple mapping function outside if you prefer inline JSX
const getTodoItemStyle = (completed: boolean) => ({
  textDecoration: completed ? 'line-through' : 'none',
});

// Extract pure render functions OUTSIDE component (prevents recreation)
const TodoItem = ({ todo }: { todo: Todo }) => (
  <li key={todo.id} style={getTodoItemStyle(todo.completed)}>
    {todo.text}
  </li>
);

const renderTodo = (todo: Todo) => <TodoItem key={todo.id} todo={todo} />;
// Extract sub-components for better composition
const TodoItems = ({ todos }: { todos: Todo[] }) => {
  if (todos.length === 0) return <EmptyState />;
  return <ul>{todos.map(renderTodo)}</ul>;
};

type TodoFormProps = {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  isSubmitting: boolean;
};

const TodoForm = ({ onSubmit, isSubmitting }: TodoFormProps) => (
  <form onSubmit={onSubmit}>
    <input name="text" placeholder="New Todo" required />
    <button type="submit" disabled={isSubmitting}>
      {isSubmitting ? 'Adding...' : 'Add Todo'}
    </button>
  </form>
);

export const TodoList = () => {
  // Type-safe data fetching hook! Autocompletes and knows the return type.
  const todosQuery = trpc.todos.getAll.useQuery();

  // Type-safe mutation hook!
  const createTodoMutation = trpc.todos.create.useMutation({
    // When a new todo is created, automatically refetch the list
    onSuccess: () => todosQuery.refetch(),
  });

  // Extract event handlers as const (convention in React 19)
  const handleCreateTodo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const text = (formData.get('text') as string).trim();
    if (text) {
      // `mutate` is also type-safe and expects `CreateTodoInput`
      createTodoMutation.mutate({ text });
      event.currentTarget.reset();
    }
  };

  // Early returns for loading/error states
  if (todosQuery.isLoading) {
    return <LoadingState />;
  }
  if (todosQuery.error) {
    return <ErrorState message={todosQuery.error.message} />;
  }

  // Extract derived state as const (clearer intent)
  const todos = todosQuery.data ?? [];
  const isSubmitting = createTodoMutation.isPending;

  return (
    <div>
      <h2>Todos</h2>
      <TodoItems todos={todos} />
      <TodoForm onSubmit={handleCreateTodo} isSubmitting={isSubmitting} />
    </div>
  );
};

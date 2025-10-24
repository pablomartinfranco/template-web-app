import { createTRPCReact } from '@trpc/react-query';
import type { TrpcRouter, TodosTrpcRouter } from '@app/server/src/router';

// Create the type-safe hook generator
export const trpc = createTRPCReact<TrpcRouter>();
export const todosTrpc = createTRPCReact<TodosTrpcRouter>();

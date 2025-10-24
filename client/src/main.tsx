/* eslint-disable @eslint-react/no-context-provider */
import React from 'react';
import ReactDOM from 'react-dom/client';
import { trpc } from './services/trpc';
import { QueryClient } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import HomePage from './pages/HomePage';

// const isDevelopment = process.env.NODE_ENV === 'development';

// const trpcUrl = isDevelopment ? 'http://localhost:4000/trpc' : '/trpc';

const trpcUrl = '/trpc';

const trpcClient = trpc.createClient({ links: [httpBatchLink({ url: trpcUrl })] });

const queryClient = new QueryClient();

const root = document.getElementById('root');

if (!root) throw new Error('Missing root element');

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <HomePage />
    </trpc.Provider>
  </React.StrictMode>
);

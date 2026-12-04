'use client';

import { environmentManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { memo } from 'react';

let browserQueryClient: QueryClient | null = null;

const makeQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
      },
    },
  });

// A client created during render would be thrown away if the first render suspends.
const getQueryClient = () => {
  if (environmentManager.isServer()) {
    return makeQueryClient();
  }

  browserQueryClient ??= makeQueryClient();

  return browserQueryClient;
};

interface Props {
  children: React.ReactNode;
}

const Component: React.FC<Props> = ({ children }) => {
  const queryClient = getQueryClient();

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};

export const QueryProvider = memo(Component);

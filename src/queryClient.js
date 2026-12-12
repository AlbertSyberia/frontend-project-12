import { QueryClient } from '@tanstack/react-query';

export const createQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      networkMode: 'always',
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
      networkMode: 'always',
    }
  },
});
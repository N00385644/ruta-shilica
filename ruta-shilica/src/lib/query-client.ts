import { QueryClient } from '@tanstack/react-query'

/**
 * Cliente de TanStack Query.
 * El contenido público se considera "fresco" durante 5 minutos; el
 * contenido demo no se reintenta en exceso porque no hay red implicada.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

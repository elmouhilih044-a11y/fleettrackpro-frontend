import { QueryClient } from "@tanstack/react-query"

const NO_RETRY_STATUSES = [400, 401, 403, 404, 409, 429]

export function createAppQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry(failureCount, error) {
          if (NO_RETRY_STATUSES.includes(error?.status)) return false
          return failureCount < 2
        },
        refetchOnWindowFocus: false,
        staleTime: 30000,
      },
      mutations: { retry: false },
    },
  })
}
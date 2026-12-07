import { QueryClient } from "@tanstack/react-query";
import { apiFetch } from "../services/api";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: ({ queryKey }) => {
        return apiFetch(queryKey[0] as string);
      },

      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

// staleTime: Data is considered fresh for 5 minutes.
// retry: 1: If an API request fails, retry it once.
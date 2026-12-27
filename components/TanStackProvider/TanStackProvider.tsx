"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

interface TanStackProviderProps {
  children: ReactNode;
}

export default function TanStackProvider({ children }: TanStackProviderProps) {
  // Тримаємо в стані: змінна модуля на сервері була б спільною
  // для різних користувачів
  const [queryClient] = useState(
    () =>
      new QueryClient({
        // Дані, щойно завантажені сервером, не запитуються вдруге
        defaultOptions: { queries: { staleTime: 30_000 } },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

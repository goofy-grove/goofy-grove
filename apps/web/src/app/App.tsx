import { HotkeysProvider } from '@goofy-grove/ui';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';

import { AuthProvider, useAuth } from '@entities/auth';

import { queryClient } from '@shared/lib';

import { router } from './lib';
import { RealtimeProvider } from './model/realtime';

const InnerApp = () => {
  const auth = useAuth();

  return <RouterProvider router={router} context={{ auth }} />;
};

export const App = () => {
  return (
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <HotkeysProvider>
          <AuthProvider>
            <RealtimeProvider>
              <InnerApp />
            </RealtimeProvider>
          </AuthProvider>
        </HotkeysProvider>

        {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
      </QueryClientProvider>
    </StrictMode>
  );
};

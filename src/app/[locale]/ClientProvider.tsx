'use client';

import { ThemeProvider } from '@emotion/react';
import { CssBaseline } from '@mui/material';
import { Provider } from 'react-redux';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import darkTheme from '@/theme/theme';
import store from '@/store/store';


export function ClientProviders({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();
  return (
    <AppRouterCacheProvider>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <ThemeProvider theme={darkTheme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </Provider>
      </QueryClientProvider>
    </AppRouterCacheProvider>
  );
}

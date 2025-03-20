'use client';

import { ThemeProvider } from '@emotion/react';
import { CssBaseline } from '@mui/material';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import customTheme from '@/theme/theme';

export function BackgroundProviders({ children }: { children: React.ReactNode }) {
  const { color, image } = useSelector((state: RootState) => state.backgroundSliceMode);
  const myTheme = customTheme(image, color);
  return (
    <ThemeProvider theme={myTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
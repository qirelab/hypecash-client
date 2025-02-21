'use client';
import React, { ReactNode } from 'react';
import { closeSnackbar, enqueueSnackbar, SnackbarProvider } from 'notistack';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';

const HypeSnackbarProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <SnackbarProvider
      autoHideDuration={3000}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
    >
      {children}
    </SnackbarProvider>
  );
};

export const showSnackbar = (message: string, severity: 'error' | 'success' | 'info') => {
  enqueueSnackbar(message, {
    content: (key) => (
      <HypeAlert
        severity={severity}
        onClose={() => closeSnackbar(key)}
        height="100%"
        width="100%"
      >
        {message}
      </HypeAlert>
    ),
  });
};

export default HypeSnackbarProvider;


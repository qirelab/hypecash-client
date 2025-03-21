
'use client';
import React from 'react';
import { Box } from '@mui/material';
import { useAuthStore } from '@/hooks/use-auth-store';
import UnauthenticatedEarnPage from './UnauthenticatedPage/UnauthenticatedPage';
import AuthenticatedEarnPage from './AuthenticatedPage/AuthenticatedPage';

export default function EarnPage() {
  const { status } = useAuthStore();

  return (
    <Box component="main" display="flex" flexDirection="column" width="100%">
      {status !== 'authenticated' ?
        <UnauthenticatedEarnPage /> :
        <AuthenticatedEarnPage />
      }
    </Box>
  );
}
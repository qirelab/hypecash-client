import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/system';

export interface SettingsItem {
  label: string;
  content: React.ReactNode;
}

export interface SettingsProps {
  title: string;
  items: SettingsItem[];
}

export const StyledIconContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
}));

export const StyledInfoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: '20px',
  padding: '20px',
  backgroundColor: theme.palette.secondary.main,
  borderRadius: '16px',
  flexDirection: 'column',
}));

export const StyledRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '10px 0 10px 0',
  '&:not(:last-child)': {
    borderBottom: `1px solid ${theme.palette.primary.dark}`,
  },
}));

export const StyledBackgroundContainer = styled(Box)(({ theme }) => ({
  padding: '2px',
  borderRadius: '16px',
  background: `linear-gradient(180deg, #373c6f, ${theme.palette.secondary.main})`,
  width: '50%',
}));


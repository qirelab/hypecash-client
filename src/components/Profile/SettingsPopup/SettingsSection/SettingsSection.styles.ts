import React, { Dispatch, SetStateAction } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/system';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export interface SettingsItem {
  label: string;
  type?: 'email';
  content: React.ReactNode;
}

export interface SettingsProps {
  title: string;
  items: SettingsItem[];
  openEmailEdit?: boolean;
  setOpenEmailEdit?: Dispatch<SetStateAction<boolean>>;
}

export const StyledIconContainer = styled(Box)(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
  alignItems: 'center',
  overflow: 'hidden',
}));

export const StyledInfoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: '20px',
  padding: '20px',
  backgroundColor: theme.palette.secondary.main,
  borderRadius: '16px',
  flexDirection: 'column',
  height: '100%',
  width: '100%',
}));

export const StyledRow = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '10px',
}));

export const StyledRowWithBorder = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  padding: '10px 0',
  gap: '10px',
  '&:not(:last-child)': {
    borderBottom: `1px solid ${theme.palette.primary.dark}`,
  },
  '#resend_button': {
    justifyContent: 'flex-start',
  },
}));

export const StyledBackgroundContainer = styled(Box)(({ theme }) => ({
  padding: '2px',
  borderRadius: '16px',
  background: `linear-gradient(180deg, #373c6f, ${theme.palette.secondary.main})`,
  width: '50%',
  '@media (width < 1024px)': {
    width: '100%',
  },
}));

export const StyledHypeButton = styled(HypeButton)(() => ({
  flexShrink: 0,
}));

import { Box, styled } from '@mui/material';
import { JSX } from 'react';

export interface WithdrawalTabProps {
  data: DataItem[];
}

export interface Row {
  name: JSX.Element;
  reward: string;
  status: JSX.Element;
  partner?: JSX.Element;
  date: string;
  details?: JSX.Element;
  reason?: string;
  from?: string;
}

export interface DataItem {
  id: string;
  name: string;
  amount: number;
  status: string;
  partner: string;
  date: string;
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  '& .MuiButtonBase-root': {
    maxWidth: 'auto',
    minWidth: 'auto',
    height: '42px',
    minHeight: 'auto',
  },
  '@media (max-width: 1024px)': {
    gap: '20px',
  },
}));

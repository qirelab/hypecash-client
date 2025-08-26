import { Box, styled } from '@mui/material';
import { JSX } from 'react';

export interface WithdrawalTabProps {
  data: DataItem[];
}

export interface Row {
  name: JSX.Element;
  reward: string;
  status: JSX.Element;
  partner: JSX.Element;
  date: string;
  details?: JSX.Element;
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
  '& .MuiButtonBase-root': {
    maxWidth: '70px',
    minWidth: 'auto',
    height: '42px',
    minHeight: 'auto',
  },
}));
import { Box, styled } from '@mui/material';
import { JSX } from 'react';
import HypeTable from '@/components/Common/HypeTable/HypeTable';

export interface Row {
  type: JSX.Element;
  reward: string;
  email: string;
  transactionId: string;
  date: string;
  status: JSX.Element;
  details?: JSX.Element;
}

export interface Cashout {
  id: string;
  method: string;
  amount: number;
  email: string;
  transactionId: string;
  completedAt: Date;
  status: string;
}

export const StyledHypeTable = styled(HypeTable<Row>)(() => ({
  '& .MuiTableCell-root .MuiTypography-root': {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  '& svg': {
    minWidth: '20px',
    minHeight: '20px',
    flexShrink: 0,
  },
  '& .MuiTableBody-root tr:last-child td': {
    borderBottom: 'none',
  },
  '@media (max-width: 1024px)': {
    '& .MuiTableCell-root:nth-of-type(1)': {
      textAlign: 'left',
    },
    '& .MuiTableCell-root:nth-of-type(2)': {
      textAlign: 'center',
    },
    '& .MuiTableCell-root:last-of-type': {
      textAlign: 'right',
    },
  },
}));

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  '@media (max-width: 1024px)': {
    gap: '20px',
  },
}));

export const StyledTypographyContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  '@media (max-width: 1024px)': {
    display: 'none',
  },
}));
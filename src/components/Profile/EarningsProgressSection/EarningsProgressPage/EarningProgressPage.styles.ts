import { Box, styled } from '@mui/material';

export interface EarningsProgressPageProps {
  type: 'earnings-in-progress' | 'earnings' | 'withdrawals' | 'surveys';
}

export const StyledBackButton = styled(Box)(() => ({
  backgroundColor: '#4D54924D',
  width: '32px',
  height: '32px',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    transform: 'translateX(2px)',
  },
}));
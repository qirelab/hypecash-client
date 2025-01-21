import { Box, styled } from '@mui/material';

export interface Earnings {
  earning: number;
  last30days: number;
}

export const StyledProfileContainer = styled(Box)(() => ({
  padding: '40px',
  backgroundColor: '#4D54924D',
  height: '100%',
  borderRadius: '20px 20px 0 0',
}));
import { Box, styled } from '@mui/material';

export const StyledTabsContainer = styled(Box)(() => ({
  display: 'none',
  gap: '10px',
  padding: '15px 16px',
  background: 'transparent',
  '@media (max-width: 1024px)': {
    display: 'flex',
  },
}));

export const StyledTab = styled(Box, {
  shouldForwardProp: (prop: string) => !['isActive'].includes(prop),
})<{ isActive: boolean }>(({ isActive }) => ({
  padding: '10px',
  borderRadius: '100px',
  cursor: 'pointer',
  height: '40px',
  display: 'flex',
  alignItems: 'center',
  textTransform: 'capitalize',
  justifyContent: 'center',
  transition: 'all 0.2s ease',
  backgroundColor: isActive ? 'rgba(145, 255, 77, 1)' : 'rgba(77, 84, 146, 0.3)',
  color: isActive ? 'rgba(7, 12, 22, 1)' : 'rgba(167, 177, 244, 1)',
  '&:hover': {
    backgroundColor: isActive ? '#3E4479' : 'rgba(77, 84, 146, 0.3)',
  },
}));

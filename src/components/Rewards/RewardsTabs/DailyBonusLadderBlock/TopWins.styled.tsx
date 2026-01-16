import { Box, styled } from '@mui/material';

export const StyledRating = styled(Box, {
  shouldForwardProp: (prop: string) => !['bgColor'].includes(prop),
})<{ bgColor: string, color: string }>(({ bgColor, color }) => ({
  padding: '5px',
  textAlign: 'center',
  borderRadius: '8px',
  backgroundColor: bgColor,
  color: color,
}));

export const StyledUser = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  marginLeft: '8px',
  '& > a': {
    height: '20px',
  },
}));

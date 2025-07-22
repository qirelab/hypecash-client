import { Box, BoxProps, styled } from '@mui/material';

export interface AvailableWaysBlockProps extends BoxProps {
  showMore?: boolean;
}

export const StyledManyMoreBox = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(77, 84, 146, 0.6)',
  padding: '10px 25px',
  borderRadius: '4px',
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backdropFilter: 'blur(3px)',
  gap: '10px',
}));

export const StyledManyMoreContainer = styled(Box)(() => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  margin: '20px 0 40px 0',
  gap: '20px',
  '@media (width <= 1024px)': {
    flexDirection: 'column',
    margin: '20px 0 20px 0',
  },
}));


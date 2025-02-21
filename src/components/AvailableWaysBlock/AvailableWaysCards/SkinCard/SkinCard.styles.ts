import { Box, BoxProps, styled } from '@mui/material';

export interface SkinCardProps extends BoxProps {
  id?: string;
  imagesrc: string;
}

export const StyledContainer = styled(Box)(() => ({
  background: '#3E4479',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '165px',
  width: '205px',
  borderRadius: '12px',
  '& img': {
    maxWidth: '100%',
  },
}));

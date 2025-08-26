import { Box, BoxProps, styled } from '@mui/material';

export interface DescriptionCardProps extends BoxProps {
  id?: string;
  title: string;
  imagesrc: string;
  description: string;
  bonus?: string;
}

export const StyledContainer = styled(Box)(() => ({
  flex: 1,
  maxWidth: '542px',
  background: '#3E4479',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  borderRadius: '16px',
  padding: '20px',
  gap: '10px',
  position: 'relative',
}));

export const StyledIconContainer = styled(Box)(() => ({
  backgroundImage: `url(/images/withdraw/bg/bg-available-ways-card.png)`,
  backgroundSize: '100%',
  backgroundRepeat: 'no-repeat',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '210px',
  height: '70px',
  borderRadius: '8px',
  overflow: 'hidden',
  '& img': {
    maxWidth: '100%',
  },
  '@media (width <= 1024px)': {
    width: '100%',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
}));

export const StyledBonusContainer = styled(Box)(() => ({
  background: 'rgba(145, 255, 77, 0.2)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '10px',
  borderRadius: '0 16px 0 16px',
  position: 'absolute',
  top: 0,
  right: 0,
  '@media (width <= 1024px)': {
    top: 'unset',
    right: 'unset',
    position: 'relative',
    borderRadius: '8px',
    width: '100%',
  },
}));
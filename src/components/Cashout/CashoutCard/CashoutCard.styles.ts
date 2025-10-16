'use client';
import { Box, BoxProps, styled } from '@mui/material';

export interface CashoutCardProps extends BoxProps{
  name: string;
  image: string;
  minAmount: number;
  currentAmount: number;
}

export const StyledCardContainer = styled(Box)(() => ({
  backgroundColor: '#3E4479',
  padding: '12px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  borderRadius: '12px',
  boxShadow: '4px 4px 9px 0px #00000017',
  maxWidth: '260px',
  minWidth: '160px',
  flex: '1 1 0',
  width: '100%',
  border: '1px solid transparent',
  transition: 'border 0.2s ease-in-out',
  cursor: 'pointer',
  '&:hover': {
    border: '1px solid #91FF4D',
  },
  '& .MuiLinearProgress-root': {
    width: 'auto',
  },
  '@media (max-width: 375px)': {
    minWidth: '125px',
  },
}));

export const StyledImageContainer = styled(Box)<{ imagesrc: string }>(({
  imagesrc,
}) => ({
  width: '100%',
  backgroundImage: `url(${imagesrc})`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  height: '135px',
  borderRadius: '10px',
}));

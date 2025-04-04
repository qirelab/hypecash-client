'use client';
import { Box, BoxProps, styled } from '@mui/material';

export const StyledMyOfferCardContainer = styled(Box)<{ selected: boolean }>(({
  selected,
}) => ({
  background: '#3E4479',
  borderRadius: '16px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '10px',
  gap: '10px',
  transformOrigin: 'center',
  transition: 'transform 0.4s ease, border 0.4s ease',
  cursor: 'pointer',
  border: selected ? '2px solid #91FF4D' : '2px solid transparent',
  boxShadow: '4px 4px 9px 0px #00000017',
  '&:hover': {
    border: '2px solid #91FF4D',
  },
}));

export const StyledBackgroundCashout = styled(Box)(() => ({
  background: 'rgba(77, 84, 146, 0.3)',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  borderRadius: '20px 20px 0 0',
  paddingTop: '40px',
}));


export const StyledOfferCardBoxImage = styled(Box)<{ imagesrc: string }>(({ imagesrc }) => ({
  borderRadius: '16px',
  width: '100%',
  height: '135px',
  backgroundImage: `url(${imagesrc})`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
}));

export interface MyOfferCardProps extends BoxProps {
  id: string;
  title: string;
  imagesrc: string;
  selected?: boolean;
}
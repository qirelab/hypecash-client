'use client';
import { Box, BoxProps, styled } from '@mui/material';

export const StyledWithdrawCardContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['hashover', 'selected'].includes(prop),
})<{ hashover?: boolean, selected: boolean }>(({
  hashover = false,
  selected,
}) => ({
  willChange: 'transform', //removes text shaking during transform
  background: '#3E4479',
  borderRadius: '16px',
  border: selected ? '2px solid #91FF4D' : '2px solid transparent',
  minWidth: '120px',
  maxWidth: '260px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '10px',
  gap: '10px',
  transformOrigin: 'center',
  transition: 'transform 0.4s ease, border 0.4s ease',
  cursor: hashover ? 'pointer' : 'default',
  '&:hover': {
    ...(hashover && {
      transform: 'scale(1.11)',
      border: '2px solid #91FF4D',
    }),
  },
  '@media (width <= 1024px)': {
    maxWidth: '195px',
  },
  '@media (width <= 842px)': {
    maxWidth: 'unset',
  },
}));

export const StyledBackgroundCashout = styled(Box)(() => ({
  background: 'rgba(77, 84, 146, 0.3)',
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  width: '100%',
  borderRadius: '20px 20px 0 0',
  padding: '40px 0 80px 0',
  marginTop: '80px',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    padding: '20px 0',
  },
}));

export const StyledWithdrawCardBoxImage = styled(Box)<{ background: string }>(({ background }) => ({
  position: 'relative',
  borderRadius: '15px',
  width: '100%',
  height: '135px',
  background: background,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
}));

export interface WithdrawCardProps extends BoxProps {
  id?: string;
  title: string;
  imagesrc: string;
  background: string;
  selected?: boolean;
  onClick?: () => void;
}

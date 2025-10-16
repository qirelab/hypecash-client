'use client';
import { Box, BoxProps, styled, Typography } from '@mui/material';

export const StyledBackgroundContainer = styled(Box)(() => ({
  cursor: 'pointer',
  aspectRatio: '31 / 53',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  background: '#3E4479',
  borderRadius: '16px',
  padding: '12px',
  border: '1px solid transparent',
  transition: 'border-color 0.3s ease, background 0.3s ease',
  '&:hover': {
    background: '#4e548a',
    borderColor: '#91FF4D',
    '& > div:first-child > div:last-child': {
      opacity: 1,
    },
  },
}));

export const StyledImageContainer = styled(Box)<{backgroundimage: string}>(({backgroundimage}) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  backgroundImage: `url(${backgroundimage})`,
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
  borderRadius: '14px',
  backgroundPosition: 'center',
  aspectRatio: '1 / 1',
}));

export const StyledPlayIconContainer = styled(Box)(() => ({
  background: 'rgba(145, 255, 77, 0.2)',
  width: '45%',
  aspectRatio: '1 / 1',
  borderRadius: '50%',
  border: '1px solid #91FF4D',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '& svg': {
    width: '24px',
    height: '24px',
  },
}));

export const StyledPriceText = styled(Typography)<{bonus: number | undefined}>(({bonus}) => ({
  textDecoration : bonus ? 'line-through' : 'none',
  color: bonus ? '#FF8D8D' : '#FFF',
  fontWeight: bonus ? 500 : 700,
  fontSize: bonus ? '14px' : '17px',
}));

export const StyledBonusContainer = styled(Box)(() => ({
  position: 'absolute',
  width: '100%',
  bottom: 0,
  right: 0,
  borderRadius: '0 0 14px 14px',
  padding: '2px 10px',
  background: 'rgba(145, 255, 77, 0.4)',
}));

export interface CardSurveyProps extends BoxProps {
  rating: number,
  title: string,
  bonus?: number,
  price: number,
  href: string,
  hoverTitle?: string,
  time: number,
}
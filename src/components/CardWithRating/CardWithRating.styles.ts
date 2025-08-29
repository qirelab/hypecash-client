'use client';
import { Box, BoxProps, styled, Typography } from '@mui/material';

export const StyledBackgroundContainer = styled(Box)(() => ({
  cursor: 'pointer',
  aspectRatio: '80 / 111',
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

export const StyledTitle = styled(Typography)(() => ({
  fontSize: '16px',
  fontWeight: 700,
  marginTop: '10px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  width: '100%',
  textAlign: 'center',
}));

export const StyledImageContainer = styled(Box)(() => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundImage: `url(/images/bg-card-rating.png)`,
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
  borderRadius: '14px',
  backgroundPosition: 'center',
  aspectRatio: '1 / 1',
  padding: '10px',
  '& img': {
    width: '100%',
    maxHeight: '100%',
  },
}));

export const StyledBonusContainer = styled(Box)(() => ({
  position: 'absolute',
  top: 0,
  right: 0,
  borderRadius: '0 14px 0 4px',
  padding: '2px 10px',
  background: 'rgba(145, 255, 77, 0.2)',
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
}));

export const StyledHoverContainer = styled(Box)(() => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 2,
  backdropFilter: 'blur(12px)',
  background: 'rgba(31, 35, 80, 0.6)',
  borderRadius: '14px',
  gap: '10px',
  transition: 'opacity 0.3s ease',
  opacity: 0,
  '& svg': {
    width: '24px',
    height: '24px',
  },
}));

export interface CardWithRatingProps extends BoxProps {
  title: string,
  rating: number,
  bonus?: number,
  linkHref?: string,
  partnerUrl?: string,
  href: string,
  hoverTitle?: string,
}
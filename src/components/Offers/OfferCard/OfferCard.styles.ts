'use client';
import { Box, BoxProps, styled, Typography } from '@mui/material';

export const StyledCardContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['withbutton'].includes(prop),
})<{ withbutton?: boolean }>(({
  withbutton,
}) => ({
  backgroundColor: '#3E4479',
  cursor: 'pointer',
  aspectRatio: withbutton ? undefined : '20 / 31',
  height: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  boxShadow: '4px 4px 9px rgba(0, 0, 0, 0.09)',
  borderRadius: '16px',
  padding: '12px',
  transition: 'background-color 0.3s ease',
  '&:hover': {
    backgroundColor: '#4E548A',
    '& > div:first-child > div:last-child': {
      opacity: 1,
    },
  },
  containerType: 'inline-size',
  '@container (min-width: 150px)': {
    'h6': {
      fontSize: '18px',
    },
    'p': {
      fontSize: '16px',
    },
    'svg': {
      width: '20px',
      height: '20px',
    },
  },
  '@container (min-width: 160px)': {
    'h6': {
      fontSize: '20px',
    },
    'p': {
      fontSize: '18px',
    },
    'svg': {
      width: '24px',
      height: '24px',
    },
  },
  '@container (min-width: 170px)': {
    'h6': {
      fontSize: '22px',
    },
    'p': {
      fontSize: '20px',
    },
    svg: {
      width: '28px',
      height: '28px',
    },
  },
}));

export const StyledCardMedia = styled(Box)<{ backgroundimage: string }>(({
  backgroundimage,
}) => ({
  backgroundImage: `url(${backgroundimage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  aspectRatio: '1 / 1',
  borderRadius: '14px',
  display: 'flex',
  justifyContent: 'right',
  position: 'relative',
  overflow: 'hidden',
}));

export const StyledIconContainer = styled(Box)(() => ({
  backdropFilter: 'blur(12px)',
  backgroundColor: '#4D54924D',
  borderRadius: '0 14px 0 4px',
  padding: '4px 10px',
  width: 'auto',
  height: '28px',
  display: 'flex',
  gap: '10px',
}));

export const StyledHoverContainer = styled(Box)(() => ({
  containerType: 'inline-size',
  backdropFilter: 'blur(12px)',
  backgroundColor: 'transparent',
  opacity: 0,
  transition: 'opacity 0.3s ease',
  display: 'flex',
  flexDirection: 'column',
  position: 'absolute',
  width: '100%',
  height: '100%',
  zIndex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  gap: '10px',
}));

export const StyledPlayButton = styled(Box)(() => ({
  backgroundColor: '#91FF4D33',
  border: '1px solid #91FF4D',
  borderRadius: '50%',
  width: '45%',
  maxWidth: '60px',
  aspectRatio: '1 / 1',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  '@container (width < 85px)': {
    '& svg': {
      width: '20px',
      height: '20px',
    },
  },
}));

export const StyledTypography = styled(Typography)(() => ({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
}));

export const StyledStartPlayText = styled(Typography)(() => ({
  '@container (width < 85px)': {
    display: 'none',
  },
}));

export interface OfferCardProps extends BoxProps {
  id: string;
  name: string;
  type?: 'game' | 'other';
  price: number;
  rating?: number;
  image: string;
  isAndroid?: boolean;
  isIos?: boolean;
  isDesktop?: boolean;
  withbutton?: boolean;
}

export interface TaskWithUserStatus {
  id: string;
  price: number;
  description: string;
  status: string;
}

export interface OfferWithTasks {
  id: string;
  gameId: number;
  name: string;
  price: number;
  image: string;
  gameUrl: string;
  description: string;
  isAndroid: boolean;
  isIos: boolean;
  isDesktop: boolean;
  type: string;
  partner: string;
  status: string;
  popularity: number;
  requirements: string;
  tasks: TaskWithUserStatus[];
}

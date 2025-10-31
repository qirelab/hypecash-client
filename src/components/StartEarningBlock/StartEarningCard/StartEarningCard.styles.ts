'use client';
import { Box, styled } from '@mui/material';

export interface StartEarningCardProps {
  id: string;
  title: string;
  description: string;
  imagesrc: string;
  imagesrctablet?: string;
  mobilebackground?: boolean;
}

export const StyledCardContainer = styled(Box)(() => ({
  backgroundColor: '#252a54',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  width: '353px',
  borderRadius: '20px',
  padding: '12px 12px 20px 12px',
  '& p': {
    margin: '0px',
  },
}));

export const StyledCardMedia = styled(Box, {
  shouldForwardProp: (prop: string) => !['imagesrc', 'imagesrctablet', 'mobilebackground'].includes(prop),
})<{ imagesrc: string, imagesrctablet?: string, mobilebackground?: boolean }>(({
  imagesrc,
  imagesrctablet,
  mobilebackground,
}) => ({
  backgroundImage: `url(${imagesrc})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  borderRadius: '18px',
  height: '245px',
  '@media (width <= 1024px)': {
    ...(imagesrctablet && {
      backgroundImage: `url(${imagesrctablet})`,
    }),
  },
  '@media (width <= 375px)': {
    ...(mobilebackground && {
      backgroundImage: `url(${imagesrc})`,
    }),
  },
}));

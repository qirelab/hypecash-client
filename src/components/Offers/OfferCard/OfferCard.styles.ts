import { Box, styled } from '@mui/material';

export const StyledCardContainer = styled(Box)(() => ({
  backgroundColor: '#3E4479',
  height: '248px',
  transition: 'background-сolor 0.3s ease',
  '&:hover': {
    backgroundColor: '#4E548A',
    '& > div:first-child > div:last-child': {
      opacity: 1,
    },
  },
}));

export const StyledCardMedia = styled(Box)<{ backgroundimage: string }>(({
  backgroundimage,
}) => ({
  backgroundImage: `url(${backgroundimage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  height: '136px',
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
  backdropFilter: 'blur(12px)',
  backgroundColor: 'transparent',
  opacity: 0,
  transition: 'opacity 0.3s ease',
}));

export const StyledPlayButton = styled(Box)(() => ({
  backgroundColor: '#91FF4D33',
}));

export interface OfferCardProps {
  name: string;
  other: string;
  price: number;
  image: string;
  isAndroid?: boolean;
  isIos?: boolean;
  isDesktop?: boolean;
}
'use client';
import { Box, BoxProps } from '@mui/material';
import { styled } from '@mui/system';
import { Task } from '@/components/Offers/OfferDetailsPopup/OfferDetailsPopup.styles';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export interface OfferDetailsProps extends BoxProps {
  id: string;
  name: string;
  image: string;
  price: number;
  isAndroid?: boolean;
  isIos?: boolean;
  isDesktop?: boolean;
  tasks: Task[];
  status: string;
  description: string;
  gameId?: string; // must deleted, only for test
}

export const StyledRewardSectionContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  padding: '0 40px 0 0',
  '@media (max-width: 1024px)': {
    flexDirection: 'column',
    padding: '0 16px 0 0',
  },
}));

export const StyledRewardSectionInnerContainer = styled(Box)(() => ({
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  maxWidth: '310px',
  width: '100%',
  padding: '10px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  boxShadow: '4px 4px 9px 0px #00000017',
  height: '215px',
  '@media (max-width: 1024px)': {
    maxWidth: '380px',
  },
}));

export const StyledOfferCardBoxImage = styled(Box, {
  shouldForwardProp: (prop: string) => !['imagesrc'].includes(prop),
})<{ imagesrc: string }>(({ imagesrc }) => ({
  borderRadius: '14px',
  width: '100%',
  maxWidth: '90px',
  height: '90px',
  backgroundImage: `url(${imagesrc})`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  position: 'relative',
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  backgroundImage: 'url(/images/offer-background.png)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  width: '100%',
  height: '135px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '14px',
}));

export const StyledTypeContainer = styled(Box)(() => ({
  position: 'absolute',
  top: 0,
  right: 0,
  backgroundColor: '#4D54924D',
  borderRadius: ' 0 14px 0 4px',
  display: 'flex',
  padding: '5px 10px',
}));

export const StyledTasksContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
}));

export const AnimatedTasksContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['expanded'].includes(prop),
})<{ expanded: boolean }>(({
  expanded = false,
}) => ({
  display: 'grid',
  gridTemplateRows: '1fr',
  transition: 'grid-template-rows 0.3s ease',
  overflow: 'hidden',
  '@media (width <= 1024px)': {
    gridTemplateRows: expanded ? '1fr' : '0fr',
  },
  '& > *': {
    minHeight: 0,
    overflow: 'hidden',
  },
}));

export const StyledHypeButton = styled(HypeButton)({
  display: 'none',
  fontWeight: 500,
  fontSize: '16px',
  '@media (width <= 1024px)': {
    display: 'block',
  },
  '&:hover': {
    backgroundColor: 'transparent',
  },
});

export const MoreButtonContainer = styled(Box)(() => ({
  width: '100%',
  display: 'none',
  justifyContent: 'center',
  '@media (width <= 1024px)': {
    display: 'flex',
  },
}));

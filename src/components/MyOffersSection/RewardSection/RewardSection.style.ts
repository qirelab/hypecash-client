'use client';
import { Box, BoxProps } from '@mui/material';
import { styled } from '@mui/system';
import { Task } from '@/components/Offers/OfferDetailsPopup/OfferDetailsPopup.styles';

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
}

export const StyledOfferCardBoxImage = styled(Box)<{ imagesrc: string }>(({ imagesrc }) => ({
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

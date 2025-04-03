'use client';
import { Box, styled } from '@mui/material';
import { OfferCardProps } from '@/components/Offers/OfferCard/OfferCard.styles';
import { FeedBack } from '@/components/FeedbacksBlock/FeedbacksBlock.styles';

export const StyledRaitingContainer = styled(Box)(() => ({
  backgroundImage: 'url(/images/raiting.png)',
  width: '290px',
  height: '50px',
}));

export interface OfferCardPropsWithDimensions extends OfferCardProps {
  width: string;
  height: string;
}

export const StyledOffersContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '20px',
  '& > div:nth-of-type(1)': {
    width: '160px',
    height: '260px',
  },
  '& > div:nth-of-type(2)': {
    width: '175px',
    height: '285px',
  },
  '& > div:nth-of-type(3)': {
    width: '160px',
    height: '260px',
  },
}));

export interface Reviews {
  total: number;
  data: FeedBack[];
}

export interface Offer {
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

export interface Offers {
  meta: { total: number; offset: number; limit: number }; 
  offers: Offer[];
}

export interface IntroBlockProps {
  reviews: Reviews;
  offers: Offers;
}
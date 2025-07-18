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
  justifyContent: 'center',
  gap: '20px',
  width: '100%',
  '& > div:nth-of-type(1)': {
    width: '32%',
  },
  '& > div:nth-of-type(2)': {
    width: '36%',
  },
  '& > div:nth-of-type(3)': {
    width: '32%',
  },
  '@media (width <= 375px)': {
    gap: '10px',
  },
}));

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '40px',
  width: '100%',
  flexDirection: 'column',
  '@media (width <= 1024px)': {
    gap: '20px',
  },
}));

export const StyledRaiting = styled(Box)(() => ({
  '@media (width <= 1024px)': {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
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
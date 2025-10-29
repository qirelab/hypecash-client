import { styled } from '@mui/material';
import OfferCard from '../Offers/OfferCard/OfferCard';
import CardWithRating from '../CardWithRating/CardWithRating';

export const StyledOfferCard = styled(OfferCard)(() => ({
  minWidth: '160px',
  '@media (width < 1024px)': {
    minWidth: '124px',
    aspectRatio: '1 / 2',
    '& div:first-of-type': {
      aspectRatio: '25 / 34',  
    },
    '& .play-button': {
      aspectRatio: '1 / 1 !important',
    },
  },
}));

export const StyledCardWithRating = styled(CardWithRating)(() => ({
  '@media (width < 1024px)': {
    maxWidth: '124px',
    aspectRatio: '62 / 107',
    '& svg': {
      width: '12px',
      height: '12px',
    },
    '& div:first-of-type': {
      aspectRatio: '25 / 34',
    },
    '& .play-button': {
      aspectRatio: '1 / 1 !important',
    },
  },
}));

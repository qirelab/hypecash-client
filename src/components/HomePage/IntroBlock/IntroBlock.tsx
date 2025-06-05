import React from 'react';
import { useTranslations } from 'next-intl';
import { Box, CircularProgress, Typography } from '@mui/material';
import OfferCard from '@/components/Offers/OfferCard/OfferCard';
import {
  IntroBlockProps, StyledContainer,
  StyledOffersContainer, StyledRaiting, StyledRaitingContainer,
} from './IntroBlock.styles';

const IntroBlock: React.FC<IntroBlockProps> = ({ reviews, offers }) => {
  const t = useTranslations('intro_block');

  return (
    <StyledContainer>
      <StyledOffersContainer>
        {offers ? offers.offers.map(({ id, name, rating, type, price, image }) => (
          <Box key={id} width="100%">
            <OfferCard id={id} name={name} rating={rating} type={type} price={price} image={image} />
          </Box>
        )) : (
          <Box display="flex" alignItems="center" justifyContent="center" width="100%" height="100%">
            <CircularProgress />
          </Box>
        )}
      </StyledOffersContainer>
      <StyledRaiting>
        <Typography variant="subtitle1" color="primary.light" fontWeight={700}>
          {t('see_our')} {reviews ? reviews.total.toLocaleString('en-US') : <CircularProgress size={14} />} {t('reviews_on')}
        </Typography>
        <StyledRaitingContainer />
      </StyledRaiting>
    </StyledContainer>
  );
};

export default IntroBlock;

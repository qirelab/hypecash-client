import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useTranslations } from 'next-intl';
import { Box, CircularProgress, Typography } from '@mui/material';
import OfferCard from '@/components/Offers/OfferCard/OfferCard';
import { RootState } from '@/store/store';
import useStatistics from '@/hooks/use-statistics';
import { StyledOffersContainer, StyledRaitingContainer } from './IntroBlock.styles';

const IntroBlock: React.FC = () => {
  const t = useTranslations('intro_block');
  const { offers, reviews } = useSelector((state: RootState) => state.statisticSliceMode);
  const { fetchOffers, fetchReviews } = useStatistics();

  useEffect(() => {
    fetchOffers();
    fetchReviews();
  }, []);

  return (
    <Box display="flex" gap="40px" flexDirection="column">
      <StyledOffersContainer>
        {offers ? offers.offers.map(({ id, name, rating, type, price, image }) => (
          <Box key={id}>
            <OfferCard id={id} name={name} rating={rating} type={type} price={price} image={image} />
          </Box>
        )) : (
          <Box display="flex" alignItems="center" justifyContent="center" width="100%" height="100%">
            <CircularProgress />
          </Box>
        )}
      </StyledOffersContainer>
      <Box>
        <Typography variant="subtitle1" color="primary.light" fontWeight={700}>
          {t('see_our')} {reviews ? reviews.total.toLocaleString('en-US') : <CircularProgress size={14} />} {t('reviews_on')}
        </Typography>
        <StyledRaitingContainer />
      </Box>
    </Box>
  );
};

export default IntroBlock;

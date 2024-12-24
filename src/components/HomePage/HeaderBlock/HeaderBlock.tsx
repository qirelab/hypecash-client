import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import AuthBlock from '@/components/Auth/AuthBlock';
import OfferCard from '@/components/Offers/OfferCard/OfferCard';
import HeaderTitle from './HeaderTitle/HeaderTitle';
import { StyledRaitingContainer } from './HeaderBlock.styles';
import { offerCards } from './HeaderCards';

const HeaderBlock: React.FC = () => {
  const t = useTranslations('HeaderBlock');
  const reviewsCount = 82235;
  return (
    <Box display="flex" justifyContent="center" flexDirection="column" gap="81px">
      <HeaderTitle />
      <Box display="flex" flexDirection="row" justifyContent="space-between">
        <AuthBlock />
        <Box display="flex" gap="40px" flexDirection="column">
          <Box display="flex" flexDirection="row" alignItems="center" gap="20px">
            {offerCards.map(({ id, name, rating, type, price, image, width, height }) => (
              <Box key={id} width={width} height={height}>
                <OfferCard id={id} name={name} rating={rating} type={type} price={price} image={image} />
              </Box>
            ))}
          </Box>
          <Box>
            <Typography variant="subtitle1" color="primary.light" fontWeight={700}>
              {t('see_our')} {reviewsCount.toLocaleString('en-US')} {t('reviews_on')}
            </Typography>
            <StyledRaitingContainer />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default HeaderBlock;

'use client';

import { Grid2, Typography } from '@mui/material';
import React from 'react';
import { useTranslations } from 'next-intl';
import { SmileySad } from '@/icons';
import OfferCard from '../OfferCard/OfferCard';
import { OfferListProps, StyledOfferContainer } from './OfferList.styles';

const OfferList: React.FC<OfferListProps> = ({ ListCard, columns = 14, ...props }) => {
  const t = useTranslations('offer_list');

  return (
    <StyledOfferContainer
      {...props}
      spacing="10px"
      rowSpacing="10px"
      container
      columns={{ xs: 6, sm: 8, md: 10, lg: 14 }}
    >
      {ListCard.length ? (
        ListCard.map(({
          id,
          name,
          price,
          image,
          isAndroid,
          isIos,
          isDesktop,
          type,
        }, index) => (
          <Grid2 key={index} size={2}>
            <OfferCard
              id={id}
              name={name}
              price={price}
              image={image}
              isAndroid={isAndroid}
              isIos={isIos}
              isDesktop={isDesktop}
              type={type}
            />
          </Grid2>
        ))
      ) : (
        <Grid2
          size={columns}
          display="flex"
          justifyContent="center"
          alignItems="center"
          flexDirection="column"
          gap="10px"
          minHeight="450px"
          height="100%"
        >
          <SmileySad size="51px" fill="rgba(167, 177, 244, 1)" />
          <Typography fontWeight={700} fontSize="24px">
            {t('no_offers_found')}
          </Typography>
        </Grid2>
      )}
    </StyledOfferContainer>
  );
};

export default OfferList;
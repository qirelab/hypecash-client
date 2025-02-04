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
      columns={columns}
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
          gameUrl,
        }, index) => (
          <Grid2 key={index} size={2}>
            <OfferCard
              id={id}
              name={name}
              price={price / 1000}
              image={image}
              isAndroid={isAndroid}
              isIos={isIos}
              isDesktop={isDesktop}
              type={type}
              gameUrl={gameUrl}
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
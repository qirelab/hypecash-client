import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import OfferCard from '@/components/Offers/OfferCard/OfferCard';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { CardDisplay, ListDisplay } from '@/icons';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import {
  EarningsInProgressTabProps,
  StyledCard,
  StyledCardContainer,
  StyledContainer,
  StyledHypeTable,
  StyledNullContainer,
} from './EarningsInProgressTab.styles';
import { useEarningsInProgressTabLogic } from './useEarningsInProgressTabLogic';

const EarningsInProgressTab: React.FC<EarningsInProgressTabProps> = ({ isCardView, setCardView, forceTableView }) => {
  const t = useTranslations('earnings_progress');
  const {
    earningsInProgressColumns, earningsInProgressRows,
    isFetching, earnings, tabletAreaRef,
  } = useEarningsInProgressTabLogic();

  return (
    <StyledContainer>
      <Box display="flex" justifyContent="space-between">
        {!forceTableView && (
          <Typography fontWeight={500} color="primary.light">
            {t('only_featured_offers')}
          </Typography>
        )}
        {!forceTableView && (
          <Box display="flex" gap="10px">
            <HypeButton onClick={() => setCardView(true)}>
              <CardDisplay fill={isCardView ? '#91FF4D' : '#A7B1F4'} />
            </HypeButton>
            <HypeButton onClick={() => setCardView(false)}>
              <ListDisplay fill={isCardView ? '#A7B1F4' : '#91FF4D'} />
            </HypeButton>
          </Box>
        )}
      </Box>
      {(!isCardView || forceTableView) &&
        <StyledHypeTable ref={tabletAreaRef}
          name="earnings"
          columns={earningsInProgressColumns}
          rows={earningsInProgressRows}
          isLoading={isFetching}
        />
      }
      {(isCardView && !forceTableView) &&
        <StyledCardContainer ref={tabletAreaRef}>
          {earnings.map(({ offer }) => (
            <StyledCard key={offer.id}>
              <OfferCard
                id={offer.id}
                name={offer.name}
                image={offer.image}
                price={offer.price / 1000}
                isAndroid={offer.isAndroid}
                isDesktop={offer.isDesktop}
                isIos={offer.isIos}
                withbutton
              />
            </StyledCard>
          ))}
          {isFetching && (
            <Box width="100%" display="flex" justifyContent="center">
              <HypeCircularProgress width="50px" height="50px" />
            </Box>
          )}
        </StyledCardContainer>
      }
      {(!isFetching && isCardView && earnings.length === 0) &&
        <StyledNullContainer>
          <Typography variant="h6" color="text.secondary" textAlign="center" fontWeight={700}>
            {t('no_earnings_in_progress')}
          </Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center" fontWeight={500}>
            {t('complete_offers_to_see_earnings')}
          </Typography>
        </StyledNullContainer>
      }
    </StyledContainer>
  );
};

export default EarningsInProgressTab;
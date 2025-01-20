import React from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { Circle } from '@/icons';
import dataAccounts from '@/store/mocks/LiveAccounts.json'; // TODO: The data must be deleted after integration
import HypeLiveAccounts from '../Common/HypeLiveAccounts/HypeLiveAccounts';
import {
  StyledBackgroundContainer, StyledContainer,
  StyledImageContainer, StyledMoneyContainer,
} from './LiveСashoutsBlock.styles';

const LiveCashoutsBlock: React.FC = () => {
  const t = useTranslations();
  const usersCashouts = 11000;
  return (
    <StyledBackgroundContainer>
      <StyledContainer>
        <Box
          display="flex"
          flexDirection="column"
          gap="20px"
          width="502px"
        >
          <Box display="flex" gap="10px" alignItems="center">
            <Circle size="12px" fill="#91FF4D" />
            <Typography variant="h5" fontWeight={700}>
              {t('live_cashouts')}
            </Typography>
          </Box>
          <HypeLiveAccounts cards={dataAccounts} />
        </Box>
        <StyledImageContainer>
          <Typography variant="h6" fontWeight={700}>
            {t('amount_of_the_money')}
          </Typography>
          <StyledMoneyContainer>
            <Typography fontSize="64px" fontWeight={800} color="success">
              ${usersCashouts}
            </Typography>
          </StyledMoneyContainer>
        </StyledImageContainer>
      </StyledContainer>
    </StyledBackgroundContainer>
  );
};

export default LiveCashoutsBlock;
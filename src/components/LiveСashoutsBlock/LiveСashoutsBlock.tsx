import React from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { Circle } from '@/icons';
import HypeLiveAccounts from '../Common/HypeLiveAccounts/HypeLiveAccounts';
import HypeCircularProgress from '../Common/HypeCircularProgress/HypeCircularProgress';
import {
  LiveCashoutsBlockProps,
  StyledBackgroundContainer, StyledContainer,
  StyledImageContainer, StyledLiveCashoutBox, StyledMoneyContainer,
} from './LiveСashoutsBlock.styles';

const LiveCashoutsBlock: React.FC<LiveCashoutsBlockProps> = ({ earning, disableFetch = false }) => {
  const t = useTranslations();
  return (
    <StyledBackgroundContainer>
      <StyledContainer>
        <StyledLiveCashoutBox>
          <Box display="flex" gap="10px" alignItems="center">
            <Circle size="12px" fill="#91FF4D" />
            <Typography variant="h5" fontWeight={700}>
              {t('live_cashouts')}
            </Typography>
          </Box>
          <HypeLiveAccounts disableFetch={disableFetch} />
        </StyledLiveCashoutBox>
        <StyledImageContainer>
          <Typography variant="h6" fontWeight={700}>
            {t('amount_of_the_money')}
          </Typography>
          <StyledMoneyContainer>
            <Typography fontSize="64px" fontWeight={800} color="success">
              {earning ?
                '$' + earning.cashoutsYesterday.toLocaleString('en-US') :
                <HypeCircularProgress width="50px" height="50px" />
              }
            </Typography>
          </StyledMoneyContainer>
        </StyledImageContainer>
      </StyledContainer>
    </StyledBackgroundContainer>
  );
};

export default LiveCashoutsBlock;
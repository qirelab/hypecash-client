import React from 'react';
import { useTranslations } from 'next-intl';
import { Box, CircularProgress, Typography } from '@mui/material';
import { Circle } from '@/icons';
import HypeLiveAccounts from '../Common/HypeLiveAccounts/HypeLiveAccounts';
import {
  LiveCashoutsBlockProps,
  StyledBackgroundContainer, StyledContainer,
  StyledImageContainer, StyledMoneyContainer,
} from './LiveСashoutsBlock.styles';

const LiveCashoutsBlock: React.FC<LiveCashoutsBlockProps> = ({ earning }) => {
  const t = useTranslations();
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
          <HypeLiveAccounts />
        </Box>
        <StyledImageContainer>
          <Typography variant="h6" fontWeight={700}>
            {t('amount_of_the_money')}
          </Typography>
          <StyledMoneyContainer>
            <Typography fontSize="64px" fontWeight={800} color="success">
              {earning ? '$' + earning.cashoutsYesterday.toLocaleString('en-US') : <CircularProgress />}
            </Typography>
          </StyledMoneyContainer>
        </StyledImageContainer>
      </StyledContainer>
    </StyledBackgroundContainer>
  );
};

export default LiveCashoutsBlock;
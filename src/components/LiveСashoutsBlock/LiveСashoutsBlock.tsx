import React, { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useSelector } from 'react-redux';
import { Box, CircularProgress, Typography } from '@mui/material';
import { Circle } from '@/icons';
import dataAccounts from '@/store/mocks/LiveAccounts.json'; // TODO: The data must be deleted after integration
import { RootState } from '@/store/store';
import useStatistics from '@/hooks/use-statistics';
import HypeLiveAccounts from '../Common/HypeLiveAccounts/HypeLiveAccounts';
import {
  StyledBackgroundContainer, StyledContainer,
  StyledImageContainer, StyledMoneyContainer,
} from './LiveСashoutsBlock.styles';

const LiveCashoutsBlock: React.FC = () => {
  const t = useTranslations();
  const { earning } = useSelector((state: RootState) => state.statisticSliceMode);
  const { fetchEarning } = useStatistics();
  useEffect(() => {
    fetchEarning();
  }, []);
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
              {earning ? '$' + earning.cashoutsYesterday.toLocaleString('en-US') : <CircularProgress />}
            </Typography>
          </StyledMoneyContainer>
        </StyledImageContainer>
      </StyledContainer>
    </StyledBackgroundContainer>
  );
};

export default LiveCashoutsBlock;
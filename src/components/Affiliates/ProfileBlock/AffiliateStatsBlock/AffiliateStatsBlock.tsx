'use client';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { ChartBar } from '@/icons';
import Icon from '@/components/Common/Icon/Icon';
import Statistic from '@/store/static/Affiliates/Statistic.json';
import {
  StyledBackgroundStatistic, StyledStatisticCard,
  StyledStatsContainer, StyledTypographySubtitle,
} from './AffiliateStatsBlock.styles';

export default function AffiliateStatsBlock() {
  const t = useTranslations();
  return (
    <StyledStatsContainer>
      <Box display="flex" alignItems="center" gap="10px">
        <ChartBar size="24px" fill="#91FF4D" />
        <Typography fontWeight="700" fontSize="20px">{t('statistics')}</Typography>
      </Box>
      <Box display="flex" flexWrap="wrap" rowGap="10px">
        {
          Statistic.map(({ subtitle, icon }, index) => (
            <StyledStatisticCard order={index === 1 ? Statistic.length : index} key={index}>
              <StyledBackgroundStatistic>
                <Icon name={icon} size="24px" fill="#91FF4D" />
              </StyledBackgroundStatistic>
              <Box>
                <Typography fontWeight="900" fontSize="20px">$0.00</Typography>
                <StyledTypographySubtitle>{t(subtitle)}</StyledTypographySubtitle>
              </Box>
            </StyledStatisticCard>
          ))
        }
      </Box>
    </StyledStatsContainer>
  );
}

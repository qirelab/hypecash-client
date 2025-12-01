'use client';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { ChartBar } from '@/icons';
import Icon from '@/components/Common/Icon/Icon';
import Statistic from '@/store/static/Affiliates/Statistic.json';
import { useUtils } from '@/utils/utils';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import {
  AffiliateStatsBlockProps,
  StyledBackgroundStatistic, StyledStatisticCard,
  StyledStatsContainer, StyledTypographySubtitle,
} from './AffiliateStatsBlock.styles';

const AffiliateStatsBlock: React.FC<AffiliateStatsBlockProps> = ({ ...props }) => {
  const t = useTranslations();
  const { getInfoByTier } = useUtils();
  const { user } = useAuthStore();

  const formatStatsValue = (
    key: string,
    value: number,
    commissionPercent: number
  ): string | number => {
    if (key === 'countUserReffer') return value;

    if (key === 'total') {
      const totalEarnings = value + (props.commission * commissionPercent) / 100;
      return `$${(totalEarnings / 1000).toFixed(2)}`;
    }

    if (key === 'last30days') {
      const last30daysEarnings = value + (props.commissionLast30days * commissionPercent) / 100;
      return `$${(last30daysEarnings / 1000).toFixed(2)}`;
    }

    const commission = (value * commissionPercent) / 100 / 1000;
    return `$${commission.toFixed(2)}`;
  };

  if (!user) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
        <HypeCircularProgress width="50px" height="50px" />
      </Box>
    );
  }

  const { commissionPercent } = getInfoByTier(user.tier);
  return (
    <StyledStatsContainer>
      <Box display="flex" alignItems="center" gap="10px">
        <ChartBar size="24px" fill="#91FF4D" />
        <Typography fontWeight="700" fontSize="20px">{t('statistics')}</Typography>
      </Box>
      <Box display="flex" flexWrap="wrap" rowGap="10px">
        {
          Statistic.map(({ subtitle, icon, key }, index) => (
            <StyledStatisticCard order={index === 1 ? Statistic.length : index} key={index}>
              <StyledBackgroundStatistic>
                <Icon name={icon} size="24px" fill="#91FF4D" />
              </StyledBackgroundStatistic>
              <Box>
                <Typography fontWeight="900" fontSize="20px">
                  {formatStatsValue(key, props[key as keyof AffiliateStatsBlockProps] as number ?? 0, commissionPercent)}
                </Typography>
                <StyledTypographySubtitle>{t(subtitle)}</StyledTypographySubtitle>
              </Box>
            </StyledStatisticCard>
          ))
        }
      </Box>
    </StyledStatsContainer>
  );
};

export default AffiliateStatsBlock;
'use client';
import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { handleAffiliatesChart, handleUserAffiliatesStats } from '@/api/affiliates';
import { useUtils } from '@/utils/utils';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import tiers from '@/store/static/Affiliates/TiersList.json';
import { useAuthStore } from '@/hooks/use-auth-store';
import { UserAffiliatesStats } from '@/components/Affiliates/ProfileBlock/AffiliatesProfileBlock.styles';
import {
  EarningsData,
  options,
  StyledChartContainer,
  StyledHeaderContainer,
  StyledPeriodContainer,
  StyledTabContainer,
} from './EarningsChart.styles';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const EarningsChart: React.FC = () => {
  const t = useTranslations();
  const chartRef = useRef(null);
  const { capitalizeEachWord, getInfoByTier } = useUtils();
  const { user } = useAuthStore();
  const tier = tiers.find(tier => tier.tierNumber === user!.tier);

  const [earningsData, setEarningsData] = useState<EarningsData[]>([]);
  const [stats, setStats] = useState<UserAffiliatesStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchEarningsData = async () => {
    try {
      setIsLoading(true);
      const [chartResult, statsResult] = await Promise.all([
        handleAffiliatesChart(30),
        handleUserAffiliatesStats(),
      ]);
      setEarningsData(chartResult.data);
      setStats(statsResult.data);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEarningsData();
  }, []);

  const chartData = useMemo(() => {
    const earningsMap = earningsData.reduce((acc, item) => {
      acc[new Date(item.createAt).toISOString().split('T')[0]] = (item.amount / 1000) * (tier!.commissionPercent / 100);
      return acc;
    }, {} as Record<string, number>);

    const days = Array.from({ length: 30 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (29 - i));
      return date;
    });

    return {
      labels: days.map(date =>
        `${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getDate().toString().padStart(2, '0')}`
      ),
      datasets: [{
        data: days.map(date => earningsMap[date.toISOString().split('T')[0]] || 0),
        borderColor: '#4E548A',
        backgroundColor: 'transparent',
        pointBackgroundColor: 'transparent',
        pointBorderColor: '#91FF4D',
        pointHoverBackgroundColor: '#91FF4D',
        pointHoverBorderColor: '#91FF4D',
        pointRadius: 4.5,
        pointHoverRadius: 4.5,
        pointBorderWidth: 1,
        pointHoverBorderWidth: 1,
        borderWidth: 1,
        tension: 0,
        fill: false,
      }],
    };
  }, [earningsData]);


  const last30daysEarnings = useMemo(() => {
    if (!stats || !user) return 0;
    const { commissionPercent } = getInfoByTier(user.tier);
    return (stats.earnings.last30days + (stats.earnings.commissionLast30days * commissionPercent) / 100) / 1000;
  }, [stats, user, getInfoByTier]);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
        <HypeCircularProgress width="50px" height="50px" />
      </Box>
    );
  }

  return (
    <StyledTabContainer>
      <Typography fontWeight={500} color="primary.light">{t('this_is_how_much_earned')}</Typography>
      <StyledChartContainer>
        <StyledHeaderContainer>
          <Box display="flex" flexDirection="column" gap="5px">
            <Typography
              fontSize="20px"
              fontWeight={700}
            >
              {capitalizeEachWord(t('affiliate_earnings'))}
            </Typography>
            <Typography fontSize="24px" fontWeight={900}>
              ${last30daysEarnings.toFixed(2)}
            </Typography>
          </Box>
          <StyledPeriodContainer>
            <Typography fontWeight={700} color="primary.light">
              {t('last_30_days')}
            </Typography>
          </StyledPeriodContainer>
        </StyledHeaderContainer>
        <Box height="200px" position="relative">
          <Line ref={chartRef} data={chartData} options={options} />
        </Box>
      </StyledChartContainer>
    </StyledTabContainer>
  );
};

export default EarningsChart;

'use client';
import React, { useRef, useMemo } from 'react';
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
import earningsTestData from '@/store/mocks/EarningsChartData.json';
import { useUtils } from '@/utils/utils';
import {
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
  const { capitalizeEachWord } = useUtils();

  const chartData = useMemo(() => {
    const earningsMap = earningsTestData.reduce((acc, item) => {
      acc[new Date(item.createAt).toISOString().split('T')[0]] = item.amount;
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
  }, [earningsTestData]);

  const totalEarnings = useMemo(() => {
    return earningsTestData.reduce((sum, item) => sum + item.amount, 0);
  }, [earningsTestData]);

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
              ${totalEarnings.toFixed(2)}
            </Typography>
          </Box>
          <StyledPeriodContainer>
            <Typography fontWeight={700} color="primary.light">
              {t('last_30_days')}
            </Typography>
          </StyledPeriodContainer>
        </StyledHeaderContainer>

        <Box sx={{ height: '200px', position: 'relative' }}>
          <Line ref={chartRef} data={chartData} options={options} />
        </Box>
      </StyledChartContainer>
    </StyledTabContainer>
  );
};

export default EarningsChart;

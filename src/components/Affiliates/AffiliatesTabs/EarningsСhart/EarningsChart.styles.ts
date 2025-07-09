import { Box, BoxProps, styled } from '@mui/material';
import { TooltipItem } from 'chart.js';

export interface EarningsData {
  amount: number;
  createAt: Date;
}

export const StyledChartContainer = styled(Box)<BoxProps>(() => ({
  background: '#3E4479',
  borderRadius: '16px',
  padding: '20px',
  color: '#FFFFFF',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
}));

export const StyledHeaderContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px',
  position: 'relative',
  zIndex: 1,
}));

export const StyledPeriodContainer = styled(Box)(() => ({
  maxWidth: '115px',
  width: '100%',
  height: '42px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#4E548A',
  borderRadius: '8px',
}));

export const StyledTabContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  '@media (width <= 1024px)': {
    gap: '20px',
  },
}));

export const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
      mode: 'index' as const,
      intersect: false,
      backgroundColor: '#070C16',
      titleColor: '#FFFFFF',
      bodyColor: '#FFFFFF',
      borderColor: 'transparent',
      borderWidth: 0,
      cornerRadius: 4,
      displayColors: false,
      padding: 4,
      callbacks: {
        title: function (context: TooltipItem<'line'>[]) {
          const dataIndex = context[0].dataIndex;
          const date = new Date();
          date.setDate(date.getDate() - (29 - dataIndex));
          return date.toLocaleDateString('en-US', {
            month: '2-digit',
            day: '2-digit',
          }).replace(/\//g, '.');
        },
        label: function (context: TooltipItem<'line'>) {
          return `$${context.parsed.y.toFixed(2)}`;
        },
      },
      caretSize: 0,
      caretPadding: 8,
      xAlign: 'right' as const,
      yAlign: 'bottom' as const,
    },
  },
  interaction: {
    mode: 'nearest' as const,
    axis: 'x' as const,
    intersect: false,
  },
  scales: {
    x: {
      display: true,
      grid: {
        display: false,
      },
      ticks: {
        color: '#A7B1F4',
        font: {
          size: 14,
          weight: 700,
        },
        maxTicksLimit: 8,
      },
      border: {
        display: true,
        color: '#2d3262',
        width: 1,
      },
    },
    y: {
      display: true,
      beginAtZero: true,
      grid: {
        display: false,
      },
      ticks: {
        color: '#A7B1F4',
        font: {
          size: 14,
          weight: 700,
        },
        callback: function (value: string | number) {
          return `$${value}`;
        },
      },
      border: {
        display: true,
        color: '#2d3262',
        width: 1,
      },
    },
  },
  elements: {
    point: {
      hoverBorderWidth: 2,
    },
  },
};
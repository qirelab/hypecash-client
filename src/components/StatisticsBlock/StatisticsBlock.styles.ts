'use client';
import { Box, BoxProps, CardContent, styled } from '@mui/material';

export const StyledStatisticBox = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'stretch',
  gap: '8px',
  '& > div': {
    flex: 1,
    maxWidth: '360px',
  },
  '@media (width <= 1024px)': {
    flexDirection: 'column',
    '& > div': {
      width: '100%',
      maxWidth: '100%',
    },
  },
}));

export const StyledCardContent = styled(CardContent)(() => ({
  alignItems: 'center',
  paddingBottom: '0 !important',
}));

export interface StatisticCard {
  icon?: string;
  title: string | number;
  description: string;
  range?: string;
  addition?: string;
  fetch?: string;
}

export interface StatisticCardsSection extends BoxProps {
  cards: StatisticCard[];
  typographyWidth?: string;
}
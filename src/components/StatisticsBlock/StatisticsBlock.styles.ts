'use client';
import styled from '@emotion/styled';
import { Box, BoxProps, CardContent } from '@mui/material';

export const StyledStatisticBox = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '8px',
  '& > div': {
    height: '100%',
    flex: 1,
    maxWidth: '360px',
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
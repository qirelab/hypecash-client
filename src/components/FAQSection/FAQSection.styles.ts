'use client';
import { Box, BoxProps } from '@mui/material';
import { styled } from '@mui/system';

export interface FAQItem {
  id: number;
  title: string;
  content: string;
}

export interface FAQsectionProps extends BoxProps{
  data: FAQItem[];
}

export const StyledBackgroundContainer = styled(Box)(() => ({
  padding: '2px',
  borderRadius: '20px',
  background: 'linear-gradient(180deg, #292f5b, #242954)',
  maxWidth: '1105px',
}));
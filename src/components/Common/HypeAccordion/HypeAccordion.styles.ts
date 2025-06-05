'use client';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

export interface HypeAccordionProps {
  title: string;
  content: string;
}

export const StylesAccordionItemTypography = styled(Typography)(() => ({
  color: '#A7B1F4',
  borderLeft: '2px solid #91FF4D',
  paddingLeft: '10px',
  '@media (width <= 1024px)': {
    fontWeight: 500,
  },
}));

export const StylesAccordionSummaryTypography = styled(Typography)(() => ({
  fontSize: '20px',
  fontWeight: 700,
  lineHeight: '28px',
  '@media (width <= 1024px)': {
    fontSize: '16px',
  },
}));

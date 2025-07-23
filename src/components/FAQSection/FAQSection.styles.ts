'use client';
import { Box, BoxProps } from '@mui/material';
import { styled } from '@mui/system';

export interface FAQItem {
  id: number;
  title: string;
  content: string;
}

export interface FAQsectionProps extends BoxProps {
  data: FAQItem[];
  compact?: boolean;
}

export const StyledBackgroundContainer = styled(Box)<{ compact?: boolean }>(({ compact = false }) => ({
  padding: '2px',
  borderRadius: '20px',
  background: 'linear-gradient(180deg, #292f5b, #242954)',
  maxWidth: '1105px',
  '@media (width <= 1024px)': {
    borderRadius: 'unset',
    padding: '0px',
    '& .MuiAccordionSummary-content': {
      margin: '15px 0',
    },
    '& .MuiAccordion-root:first-of-type .MuiAccordionSummary-root': {
      borderTopLeftRadius: '0px',
      borderTopRightRadius: '0px',
    },
    '& .MuiAccordion-root:last-of-type': {
      borderBottomLeftRadius: '8px',
      borderBottomRightRadius: '8px',
      backgroundColor: '#242954',
      '& .MuiAccordionDetails-root': {
        borderBottomLeftRadius: '8px',
        borderBottomRightRadius: '8px',
      },
    },
    '& .MuiAccordionSummary-root:first-child': {
      borderTopLeftRadius: '0px',
      borderTopRightRadius: '0px',
      borderBottomLeftRadius: '0px',
      borderBottomRightRadius: '0px',
    },
    '& .MuiAccordion-region': {
      background: '#242954',
      paddingBottom: '8px',
    },
    '& .MuiAccordionDetails-root': {
      margin: compact ? 'unset' : '0 15px',
      borderRadius: compact ? 'unset' : '8px',
      paddingLeft: compact ? '16px' : '5px',
      '@media (width <= 375px)': {
        margin: '0',
        paddingLeft: '15px',
      },
    },
  },
}));
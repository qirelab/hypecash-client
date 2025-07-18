'use client';
import styled from '@emotion/styled';
import { Grid2, Grid2Props } from '@mui/material';

export const StyledFeedbackContainer = styled(Grid2)(() => ({
  display: 'grid',
  gap: '10px',
  width: '100%',

  '@media (width <= 540px)': {
    gridTemplateColumns: '1fr',
    '& .feedback-card:nth-child(n+4)': {
      display: 'none',
    },
  },

  '@media (width > 540px) and (width <= 1024px)': {
    gridTemplateColumns: 'repeat(2, 1fr)',
    '& .feedback-card:nth-child(n+5)': {
      display: 'none',
    },
  },

  '@media (width > 1024px)': {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
}));

export const StyledGridFeedBack = styled(Grid2)(() => ({
  '& > .MuiBox-root': {
    height: '100%',
    '& > .MuiPaper-root': {
      justifyContent: 'space-between',
    },
  },
}));

export interface FeedBack {
  id: number;
  title: string;
  text: string;
  author: string;
  date: Date;
  image: string;
}

export interface FeedbacksBlockProps extends Grid2Props {
  feedBacks: FeedBack[];
}

'use client';
import styled from '@emotion/styled';
import { Grid2, Grid2Props } from '@mui/material';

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

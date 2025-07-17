import { Box, BoxProps, styled } from '@mui/material';
import { FeedBack } from '../FeedbacksBlock/FeedbacksBlock.styles';

export const StyledGridBox = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  '@media (width > 540px) and (width <= 1024px)': {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gridTemplateRows: 'repeat(2, 1fr)',
    gap: '10px',
    '& > .MuiBox-root': {
      overflow: 'hidden',
      '& > .MuiCard-root': {
        height: '100%',
        justifyContent: 'flex-start',
      },
    },
  },
  '@media (width <= 540px)': {
    flexDirection: 'column',
    gap: '20px',
  },
}));

export interface Reviews {
  total: number;
  data: FeedBack[];
}

export interface ReviewBlockProps extends BoxProps {
  reviews: Reviews;
}
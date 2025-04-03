import { BoxProps } from '@mui/material';
import { FeedBack } from '../FeedbacksBlock/FeedbacksBlock.styles';

export interface Reviews {
  total: number;
  data: FeedBack[];
}

export interface ReviewBlockProps extends BoxProps {
  reviews: Reviews;
}
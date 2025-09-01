import {
  Box, CardActions, CardContent,
  Grid2Props,
  ListItem, ListItemAvatar, ListItemText,
  Typography,
} from '@mui/material';
import { useLocale } from 'next-intl';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { formatDateToMonthDay } from '@/utils/serverUtils';
import HypeCircularProgress from '../Common/HypeCircularProgress/HypeCircularProgress';
import { FeedBack, StyledGridFeedBack, StyledFeedbackContainer } from './FeedbacksBlock.styles';

export interface Reviews {
  total: number;
  data: FeedBack[];
}

export interface FeedbacksBlockProps extends Grid2Props {
  reviews: Reviews;
}

const FeedbacksBlock: React.FC<FeedbacksBlockProps> = ({ reviews, maxWidth = '1105px', ...props }) => {
  const locale = useLocale();

  return (
    <StyledFeedbackContainer {...props} maxWidth={maxWidth}>
      {reviews ? reviews.data.slice(0, 6).map(({ id, title, text, author, date, image }) => (
        <StyledGridFeedBack key={id}>
          <HypeCard type="feedback" height="100%">
            <CardContent>
              <Box>
                <img src="/images/feedback.png" alt="feedback" />
                <Typography>{title}</Typography>
              </Box>
              <Typography>{text}</Typography>
            </CardContent>
            <CardActions>
              <ListItem alignItems="center">
                <ListItemAvatar>
                  <HypeAvatar size="32px" showborder={false} src={image} />
                </ListItemAvatar>
                <ListItemText
                  primary={author}
                  secondary={formatDateToMonthDay(date, locale)}
                />
              </ListItem>
            </CardActions>
          </HypeCard>
        </StyledGridFeedBack>
      )) :
        <Box display="flex" alignItems="center" justifyContent="center" width="100%" height="100%">
          <HypeCircularProgress width="50px" height="50px" />
        </Box>
      }
    </StyledFeedbackContainer>
  );
};

export default FeedbacksBlock;
'use client';

import {
  Box, CardActions, CardContent,
  CircularProgress, Grid2, Grid2Props,
  ListItem, ListItemAvatar, ListItemText,
  Typography,
} from '@mui/material';
import { useLocale } from 'next-intl';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { RootState } from '@/store/store';
import useStatistics from '@/hooks/use-statistics';
import { useUtils } from '@/utils/utils';
import { StyledGridFeedBack } from './FeedbacksBlock.styles';

const FeedbacksBlock: React.FC<Grid2Props> = ({ maxWidth = '1105px', ...props }) => {
  const { fetchReviews } = useStatistics();
  const { formatDateToMonthDay } = useUtils();
  const { reviews } = useSelector((state: RootState) => state.statisticSliceMode);
  const locale = useLocale();

  useEffect(() => {
    fetchReviews();
  }, []);
  return (
    <Grid2 {...props} container spacing="10px" rowSpacing="10px" width="100%" maxWidth={maxWidth}>
      {reviews ? reviews.data.slice(0, 6).map(({ id, title, text, author, date, image }) => (
        <StyledGridFeedBack key={id} size={4}>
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
          <CircularProgress />
        </Box>
      }
    </Grid2>
  );
};

export default FeedbacksBlock;
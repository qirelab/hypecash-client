import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useLocale } from 'next-intl';
import { Box, BoxProps, CardActions, CardContent, ListItem, ListItemText, Typography, CircularProgress } from '@mui/material';
import { Scrollbar } from 'swiper/modules';
import HypeCarousel from '@/components/Common/HypeCarousel/HypeCarousel';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import useStatistics from '@/hooks/use-statistics';
import { RootState } from '@/store/store';
import { useUtils } from '@/utils/utils';

const ReviewBlock: React.FC<BoxProps> = ({ width = '100%', ...props }) => {
  const { fetchReviews } = useStatistics();
  const { formatDateToMonthDay } = useUtils();
  const { reviews } = useSelector((state: RootState) => state.statisticSliceMode);
  const locale = useLocale();

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <Box {...props} width={width}>
      {reviews ? (
        <HypeCarousel
          modules={[Scrollbar]}
          spaceBetween={20}
          scrollbar={{ draggable: true }}
        >
          {reviews.data.map(({ id, title, text, author, date }) => (
            <HypeCard key={id} type="feedback" height="-webkit-fill-available">
              <CardContent>
                <Box>
                  <img src="/images/feedback.png" alt="feedback" />
                  <Typography>{title}</Typography>
                </Box>
                <Typography>{text}</Typography>
              </CardContent>
              <CardActions>
                <ListItem alignItems="center">
                  <ListItemText
                    secondary={`${author}, ${formatDateToMonthDay(date, locale)}`}
                  />
                </ListItem>
              </CardActions>
            </HypeCard>
          ))}
        </HypeCarousel>
      ) : (
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          width="100%"
          height="100%"
        >
          <CircularProgress />
        </Box>
      )}
    </Box>
  );
};

export default ReviewBlock;

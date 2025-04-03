'use client';
import React from 'react';
import { useLocale } from 'next-intl';
import { Box, CardActions, CardContent, ListItem, ListItemText, Typography, CircularProgress } from '@mui/material';
import { Scrollbar } from 'swiper/modules';
import HypeCarousel from '@/components/Common/HypeCarousel/HypeCarousel';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import { formatDateToMonthDay } from '@/utils/serverUtils';
import { ReviewBlockProps } from './ReviewBlock.styles';

const ReviewBlock: React.FC<ReviewBlockProps> = ({ width = '100%', reviews, ...props }) => {
  const locale = useLocale();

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

'use client';
import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useLocale } from 'next-intl';
import { Box, CardActions, CardContent, ListItem, ListItemText, Typography } from '@mui/material';
import { Scrollbar } from 'swiper/modules';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import { formatDateToMonthDay } from '@/utils/serverUtils';
import { FeedBack } from '../FeedbacksBlock/FeedbacksBlock.styles';
import HypeCircularProgress from '../Common/HypeCircularProgress/HypeCircularProgress';
import { ReviewBlockProps, StyledGridBox } from './ReviewBlock.styles';

const HypeCarousel = dynamic(() => import('@/components/Common/HypeCarousel/HypeCarousel'), { ssr: false });

const ReviewBlock: React.FC<ReviewBlockProps> = ({ width = '100%', reviews, ...props }) => {
  const locale = useLocale();

  const [isTablet, setIsTablet] = useState(typeof window !== 'undefined' ? window.innerWidth <= 1024 : false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 540 : false);

  useEffect(() => {
    const handleResize = () => {
      setIsTablet(window.innerWidth <= 1024);
      setIsMobile(window.innerWidth <= 540);
    };
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const groupedReviews = reviews?.data
    ? (isTablet
      ? reviews.data.reduce<FeedBack[][]>((acc, review, index) => {
        if (isMobile ? index % 3 === 0 : index % 4 === 0) acc.push([]);
        acc[acc.length - 1].push(review);
        return acc;
      }, [])
      : reviews.data.map((review: FeedBack) => [review])
    )
    : [];

  return (
    <Box {...props} width={width}>
      {reviews ? (
        <HypeCarousel
          slidesPerView={1}
          modules={[Scrollbar]}
          spaceBetween={20}
          scrollbar={{ draggable: true }}
          breakpoints={{
            1025: { slidesPerView: 3 },
          }}
        >
          {groupedReviews.map((group, index) => (
            <StyledGridBox key={index}>
              {group.map(({ id, title, text, author, date }) => (
                <HypeCard
                  key={id}
                  type="feedback"
                  height={isMobile ? 'auto' : '-webkit-fill-available'}>
                  <CardContent>
                    <Box>
                      <img src="/images/feedback.png" alt="feedback" />
                      <Typography>{title}</Typography>
                    </Box>
                    <Typography>{text}</Typography>
                  </CardContent>
                  <CardActions>
                    <ListItem alignItems="center">
                      <ListItemText secondary={`${author}, ${formatDateToMonthDay(date, locale)}`} />
                    </ListItem>
                  </CardActions>
                </HypeCard>
              ))}
            </StyledGridBox>
          ))}
        </HypeCarousel>
      ) : (
        <Box display="flex" alignItems="center" justifyContent="center" width="100%" height="100%">
          <HypeCircularProgress width="50px" height="50px" />
        </Box>
      )}
    </Box>
  );
};

export default ReviewBlock;

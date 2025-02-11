import React from 'react';
import { Box, BoxProps, CardActions, CardContent, ListItem, ListItemText, Typography } from '@mui/material';
import { Scrollbar } from 'swiper/modules';
import Reviews from '@/store/mocks/Reviews.json';
import HypeCarousel from '@/components/Common/HypeCarousel/HypeCarousel';
import HypeCard from '@/components/Common/HypeCard/HypeCard';

const ReviewBlock: React.FC<BoxProps> = ({ width = '100%', ...props }) => {
  return (
    <Box {...props} width={width}>
      <HypeCarousel
        modules={[Scrollbar]}
        spaceBetween={20}
        scrollbar={{ draggable: true }}
      >
        {Reviews.map(({ id, title, text, author, date }) => (
          <HypeCard key={id} type="feedback">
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
                  secondary={`${author}, ${date}`}
                />
              </ListItem>
            </CardActions>
          </HypeCard>))}
      </HypeCarousel>
    </Box>
  );
};

export default ReviewBlock;

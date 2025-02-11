'use client';
import React, { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type SwiperCore from 'swiper';
import { Box } from '@mui/material';
import 'swiper/css';
import { HypeCarouselProps, StyledPaginationCarousel } from './HypeCarousel.styles';

const HypeCarousel: React.FC<HypeCarouselProps> = ({ children, slidesPerView = 3, ...swiperProps }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperCore | null>(null);

  const slidesCount = React.Children.count(children);
  const paginationCount = Math.max(1, Math.ceil(slidesCount - slidesPerView + 1));

  const handlePaginationChange = (_: unknown, page: number) => {
    const newIndex = page - 1;
    setActiveIndex(newIndex);
    swiperRef.current?.slideTo(newIndex);
  };

  return (
    <Box width="100%">
      <Swiper
        {...swiperProps}
        slidesPerView={slidesPerView}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {React.Children.map(children, (child, index) => (
          <SwiperSlide key={index} style={{ display: 'flex' }}>
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
      <Box display="flex" justifyContent="center" marginTop="40px">
        <StyledPaginationCarousel
          count={paginationCount}
          page={activeIndex + 1}
          onChange={handlePaginationChange}
        />
      </Box>
    </Box>
  );
};

export default HypeCarousel;
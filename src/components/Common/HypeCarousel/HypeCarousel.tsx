'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Swiper } from 'swiper/react';
import type SwiperCore from 'swiper';
import { Box } from '@mui/material';
import 'swiper/css';
import { 
  HypeCarouselProps, 
  StyledPaginationCarousel,
  StyledPagginationContauner,
  StyledSwiperSlide,
} from './HypeCarousel.styles';

const HypeCarousel: React.FC<HypeCarouselProps> = ({
  children,
  slidesPerView = 3,
  showDefaultPaggination = true,
  externalActiveIndex,
  onIndexChange,
  ...swiperProps
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperCore | null>(null);

  const slidesCount = React.Children.count(children);
  const paginationCount =
    typeof slidesPerView === 'string'
      ? slidesCount
      : Math.max(1, Math.ceil(slidesCount - slidesPerView + 1));

  const handlePaginationChange = (_: unknown, page: number) => {
    const newIndex = page - 1;
    setActiveIndex(newIndex);
    swiperRef.current?.slideTo(newIndex);
    onIndexChange?.(newIndex);
  };

  useEffect(() => {
    if (externalActiveIndex !== undefined && externalActiveIndex !== activeIndex) {
      setActiveIndex(externalActiveIndex);
      swiperRef.current?.slideTo(externalActiveIndex);
    }
  }, [externalActiveIndex]);

  return (
    <Box width="100%">
      <Swiper
        {...swiperProps}
        slidesPerView={slidesPerView}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {React.Children.map(children, (child, index) => (
          <StyledSwiperSlide key={index}>
            {child}
          </StyledSwiperSlide>
        ))}
      </Swiper>
      {showDefaultPaggination &&
        <StyledPagginationContauner>
          <StyledPaginationCarousel
            count={paginationCount}
            page={activeIndex + 1}
            onChange={handlePaginationChange}
          />
        </StyledPagginationContauner>
      }
    </Box>
  );
};

export default HypeCarousel;
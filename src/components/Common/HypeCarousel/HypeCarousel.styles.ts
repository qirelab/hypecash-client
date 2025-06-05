import styled from '@emotion/styled';
import { Box, Pagination } from '@mui/material';
import { ReactNode } from 'react';
import { SwiperProps, SwiperSlide } from 'swiper/react';

export const StyledPaginationCarousel = styled(Pagination)(() => ({
  height: '28px',
  '& .MuiPagination-ul': {
    gap: '0px',
  },
  '& li': {
    width: '28px',
    height: '28px',
    '& > div': {
      backgroundColor: 'transparent',
    },
    '&:last-child button, &:first-child button': {
      background: '#91FF4D',
      cursor: 'pointer',
      '&:hover': {
        opacity: '1',
        background: '#52F915',
      },
      '& svg': {
        fill: 'black',
      },
      '&.Mui-disabled, &.Mui-disabled:hover': {
        opacity: 1,
        background: '#242954',
        '& svg': {
          fill: 'white',
        },
      },
    },
    '& button': {
      borderRadius: '4px',
      fontWeight: '400',
      fontSize: '13px',
      minWidth: '28px',
      background: 'none',
      '& span': {
        display: 'none',
      },
      '&:hover': {
        background: 'none',
        opacity: '1',
      },
      '&.Mui-selected': {
        background: 'none',
        color: 'white',
        '&:hover': {
          opacity: '1',
          background: 'none',
        },
      },
    },
  },
}));

export const StyledSwiperSlide = styled(SwiperSlide)(() => ({
  display: 'flex',
  height: 'auto',
}));

export const StyledPagginationContauner = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'center',
  marginTop: '40px',
  '@media (width <= 1024px)': {
    marginTop: '20px',
  },
}));

export interface Review {
  id: number;
  title: string;
  text: string;
  author: string;
  date: string;
}

export interface HypeCarouselProps extends SwiperProps {
  children: ReactNode[] | ReactNode;
  slidesPerView?: number | 'auto';
  showDefaultPaggination?: boolean;
  externalActiveIndex?: number;
  onIndexChange?: (index: number) => void;
}
'use client';
import { Box, styled } from '@mui/material';
import FilterSection from '@/components/Offers/FilterSection/FilterSection';
import { Platforms } from '../offers/page';

export const StyledBackgroundContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  background: 'rgba(77, 84, 146, 0.3)',
  borderRadius: '20px 20px 0 0',
  width: '100%',
  justifyContent: 'center',
  gap: '20px',
  padding: '40px 0 30px 40px',
  '@media (width < 1024px)': {
    padding: '20px 0 20px 15px',
    borderRadius: '0',
  },
}));

export const StyledFilterSection = styled(FilterSection)(() => ({
  '& h5': {
    fontSize: '20px',
  },
}));

export interface FiltersOffers {
  platforms: Platforms;
  limit: number;
}
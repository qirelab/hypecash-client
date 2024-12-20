'use client';
import { Box } from '@mui/material';
import FilterSection from '@/components/Offers/FilterSection/FilterSection';
import OfferList from '@/components/Offers/OfferList/OfferList';
import { cardList } from '@/components/Offers/OfferList/testMass';

export default function OffersPage() {
  return (
    <Box height="100%">
      <FilterSection />
      <Box >
        <OfferList ListCard={cardList} />
      </Box>
    </Box>
  );
}
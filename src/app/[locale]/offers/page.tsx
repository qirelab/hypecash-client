'use client';
import FilterSection from '@/components/Offers/FilterSection/FilterSection';
import { Box } from '@mui/material';
import OfferList from '@/components/Offers/OfferList/OfferList';
import { cardList } from '@/components/Offers/OfferList/testMass';

export default function OffersPage() {
  return (
    <Box>
    <FilterSection />
    <Box padding="30px" minHeight="100vh" height="100vh">
      <OfferList ListCard={cardList} />
    </Box>
    </Box>
  );
}
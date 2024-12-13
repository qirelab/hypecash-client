'use client';
import OfferCard from '@/components/Offers/OfferCard/OfferCard';

export default function OffersPage() {
  return (
      <OfferCard
        name="Name"
        type="Other"
        price={65.0}
        image="/images/game.png"
        isAndroid
        isDesktop
      />
  );
}
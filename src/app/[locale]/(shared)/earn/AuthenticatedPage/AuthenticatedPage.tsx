
import React from 'react';
import FeaturedOffersSection from '@/components/FeaturedSections/FeaturedOffersSection';
import FeaturedSurveysSection from '@/components/FeaturedSections/FeaturedSurveysSection';
import OfferPartnersSection from '@/components/FeaturedSections/OfferPartnersSection';
import SurveysPartnerSection from '@/components/FeaturedSections/SurveysPartnerSection';
import { StyledBackgroundContainer } from '../page.styles';

export default function AuthenticatedEarnPage() {
  return (
    <StyledBackgroundContainer>
      <FeaturedOffersSection
        width="100%"
        display="flex"
        alignItems="center" />
      <FeaturedSurveysSection
        width="100%"
        display="flex"
        alignItems="center" />
      <OfferPartnersSection
        width="100%"
        display="flex"
        alignItems="center" />
      <SurveysPartnerSection
        width="100%"
        display="flex"
        alignItems="center" />
    </StyledBackgroundContainer>
  );
}
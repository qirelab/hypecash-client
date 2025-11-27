
'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { AxiosError, AxiosResponse } from 'axios';
import FeaturedOffersSection from '@/components/FeaturedSections/FeaturedOffersSection';
// import FeaturedSurveysSection from '@/components/FeaturedSections/FeaturedSurveysSection';
import OfferPartnersSection from '@/components/FeaturedSections/OfferPartnersSection';
// import SurveysPartnerSection from '@/components/FeaturedSections/SurveysPartnerSection';
import { OfferCardProps } from '@/components/Offers/OfferCard/OfferCard.styles';
import { Platforms } from '@/components/Offers/FilterSection/useFilterLogic';
import { handleOffersFetch } from '@/api/offer';
import { showSnackbar } from '../../../HypeSnackbarProvider';
import { OffersResponse } from '../offers/page';
import { FiltersOffers, StyledBackgroundContainer, StyledFilterSection } from './page.styles';

export default function AuthenticatedEarnPage() {
  const [listOffers, setListOffers] = useState<OfferCardProps[]>([]);
  const [fetching, setFetching] = useState(false);
  const [filterAttributes, setFilterAttributes] = useState({
    platforms: { android: false, ios: false, desktop: false },
    limit: 15,
  });

  const updateFilters = useCallback(
    (filters: Omit<FiltersOffers, 'limit'>) => {
      setFilterAttributes((prev) => ({
        ...prev,
        ...filters,
      }));
      setFetching(true);
    },
    [setFilterAttributes]
  );

  const generateQueryString = (filters: FiltersOffers): string => {
    const { platforms, limit } = filters;

    const params = new URLSearchParams();
    const selectedPlatforms = Object.keys(platforms)
      .filter((key) => platforms[key as keyof Platforms])
      .join(',');

    if (selectedPlatforms) params.append('platform', selectedPlatforms);
    if (limit) params.append('limit', limit.toString());

    return params.toString();
  };

  const fetchData = useCallback(async () => {
    try {
      const params = generateQueryString(filterAttributes);
      const res: AxiosResponse<OffersResponse> = await handleOffersFetch(params);
      const { meta, offers } = res.data;
      if (meta && offers) {
        setListOffers(offers);
        setFetching(false);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    }
  }, [filterAttributes, listOffers]);

  useEffect(() => {
    if (fetching)
      fetchData();
  }, [fetching]);

  return (
    <>
      <StyledFilterSection updateFilters={updateFilters}
        includeSearch={false}
        includeSort={false}
        showTabletView={false}
        titleText="filter_offer.earn"
      />
      <StyledBackgroundContainer>
        <FeaturedOffersSection
          offers={listOffers}
          width="100%"
          display="flex"
          alignItems="center" />
        {/* ! hidden-functionality - surveys */}
        {/* {
          process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true' &&
          <FeaturedSurveysSection
            width="100%"
            display="flex"
            alignItems="center" />
        } */}
        <OfferPartnersSection
          width="100%"
          display="flex"
          alignItems="center" />
        {/* ! hidden-functionality - surveys */}
        {/* {
          process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true' &&
          <SurveysPartnerSection
            width="100%"
            display="flex"
            alignItems="center" />
        } */}
      </StyledBackgroundContainer>
    </>
  );
}

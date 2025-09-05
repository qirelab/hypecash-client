'use client';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Box } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AxiosResponse } from 'axios';
import FilterSection from '@/components/Offers/FilterSection/FilterSection';
import OfferList from '@/components/Offers/OfferList/OfferList';
import OffersTabs from '@/components/Offers/OffersTabs/OffersTabs';
import { handleOffersFetch } from '@/api/offer';
import { OfferCardProps } from '@/components/Offers/OfferCard/OfferCard.styles';
import { StyledLoadingBox } from '@/components/Offers/OfferList/OfferList.styles';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import { FiltersOffers, Platforms, SortOption } from '@/components/Offers/FilterSection/useFilterLogic';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';

export interface OffersResponse {
  meta: {
    total: number;
    offset: number;
    limit: number;
  };
  offers: OfferCardProps[];
}

export default function OffersPage() {
  const PAGE_SIZE = 10;
  const t = useTranslations('');
  const [displayloading, setDisplayLoading] = useState(false);
  const [listOffers, setListOffers] = useState<OfferCardProps[]>([]);
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab');
  const listOffersContainerRef = useRef<HTMLDivElement | null>(null);
  const [filterAttributes, setFilterAttributes] = useState<FiltersOffers>({
    search: '',
    platforms: { android: false, ios: false, desktop: false },
    sort: SortOption.Popular,
  });
  const { isFetching, setIsFetching, setHasMore, page, nextPage, reset } = useInfiniteScroll({
    triggerAreaRef: listOffersContainerRef, inititalFetching: false, inititalMore: false,
  });

  const fetchData = useCallback(async () => {
    try {
      const offset = (page - 1) * PAGE_SIZE;
      const params = generateQueryString(filterAttributes, tab, offset);
      const res: AxiosResponse<OffersResponse> = await handleOffersFetch(params);
      const { meta, offers } = res.data;
      if (meta && offers) {
        const currentOffers: OfferCardProps[] = listOffers;
        currentOffers.push(...offers);
        setListOffers(currentOffers);
        setHasMore(offers.length === PAGE_SIZE && offers.length + offset < meta.total);
        nextPage();
        setDisplayLoading(false);
      }
    } finally {
      setIsFetching(false);
    }
  }, [filterAttributes, listOffers, page, tab]);

  useEffect(() => {
    if (isFetching) {
      setDisplayLoading(true);
      fetchData();
    }
  }, [isFetching, tab]);

  const updateFilters = useCallback(
    (filters: FiltersOffers) => {
      setFilterAttributes((prev) => ({
        ...prev,
        ...filters,
      }));
      setListOffers([]);
      reset();
      setIsFetching(true);
    },
    [setFilterAttributes]
  );

  const generateQueryString = (filters: FiltersOffers, tab: string | null, offset: number): string => {
    const { search, platforms, sort } = filters;

    const params = new URLSearchParams();
    const selectedPlatforms = Object.keys(platforms)
      .filter((key) => platforms[key as keyof Platforms])
      .join(',');

    if (search) params.append('search', search);
    if (selectedPlatforms) params.append('platform', selectedPlatforms);
    if (sort) params.append('sort', sort);
    if (PAGE_SIZE) params.append('limit', PAGE_SIZE.toString());
    if (offset) params.append('offset', offset.toString());

    if (tab === 'game' || tab === 'other') {
      params.append('type', tab);
    }

    return params.toString();
  };

  return (
    <Box component="main" display="flex" flexDirection="column" flex={1}>
      <OffersTabs
        currentTab={tab || 'all'}
      />
      <FilterSection
        updateFilters={updateFilters}
        titleText={t('filter_offer.all_offers')}
        includeSearch={true}
        includeSort={true}
        atLeastOnePlatform={true}
      />
      <Box component="section" display="flex" flexDirection="column" flex={1}>
        {(!isFetching || listOffers.length > 0) &&
          <OfferList ListCard={listOffers} ref={listOffersContainerRef} />
        }
        <StyledLoadingBox displayloading={displayloading}>
          <HypeCircularProgress width="50px" height="50px" />
        </StyledLoadingBox>
      </Box>
    </Box>
  );
}
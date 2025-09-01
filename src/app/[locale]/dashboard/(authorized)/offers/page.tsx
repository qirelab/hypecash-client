'use client';
import { useTranslations } from 'next-intl';
import { useSearchParams, useRouter } from 'next/navigation';
import { Box } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AxiosError, AxiosResponse } from 'axios';
import FilterSection from '@/components/Offers/FilterSection/FilterSection';
import OfferList from '@/components/Offers/OfferList/OfferList';
import OffersTabs from '@/components/Offers/OffersTabs/OffersTabs';
import { handleOffersFetch } from '@/api/offer';
import { OfferCardProps } from '@/components/Offers/OfferCard/OfferCard.styles';
import { StyledLoadingBox } from '@/components/Offers/OfferList/OfferList.styles';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';

export interface OffersResponse {
  meta: {
    total: number;
    offset: number;
    limit: number;
  };
  offers: OfferCardProps[];
}

export interface Platforms {
  android: boolean;
  ios: boolean;
  desktop: boolean;
}

export interface FiltersOffers {
  search: string;
  platforms: Platforms;
  sort: string;
  limit: number;
}

export default function OffersPage() {
  const t = useTranslations('');
  const [displayloading, setDisplayLoading] = useState(false);
  const [listOffers, setListOffers] = useState<OfferCardProps[]>([]);
  const [offset, setOffset] = useState(0);
  const [fetching, setFetching] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const searchParams = useSearchParams();
  const router = useRouter();
  const tab = searchParams.get('tab');
  const [filterAttributes, setFilterAttributes] = useState({
    search: '',
    platforms: { android: false, ios: false, desktop: false },
    sort: '',
    limit: 10,
  });

  const listOffersRef = useRef<OfferCardProps[]>(listOffers);
  const listOffersContainerRef = useRef<HTMLDivElement | null>(null);
  const totalCountRef = useRef(totalCount);
  const offsetRef = useRef(offset);
  const fetchingRef = useRef(fetching);

  useEffect(() => {
    listOffersRef.current = listOffers;
    totalCountRef.current = totalCount;
    offsetRef.current = offset;
    fetchingRef.current = fetching;
  }, [listOffers, totalCount, offset, fetching]);

  useEffect(() => {
    document.addEventListener('scroll', scrollHandler);

    return function () {
      document.removeEventListener('scroll', scrollHandler);
    };
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const params = generateQueryString(filterAttributes, tab);
      const res: AxiosResponse<OffersResponse> = await handleOffersFetch(params);
      const { meta, offers } = res.data;
      if (meta && offers) {
        let currentOffers: OfferCardProps[] = [];
        if (offset) {
          currentOffers = listOffers;
          currentOffers.push(...offers);
        } else {
          currentOffers = offers;
        }
        setListOffers(currentOffers);
        setFetching(false);
        setDisplayLoading(false);
        setTotalCount(meta.total);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    }
  }, [filterAttributes, listOffers, offset, tab]);

  useEffect(() => {
    setOffset(0);
    setFetching(true);
  }, [tab]);

  useEffect(() => {
    if (fetching) {
      setDisplayLoading(true);
      fetchData();
    }
  }, [fetching, tab]);

  const updateFilters = useCallback(
    (filters: Omit<FiltersOffers, 'limit'>) => {
      setFilterAttributes((prev) => ({
        ...prev,
        ...filters,
      }));
      setOffset(0);
      setFetching(true);
    },
    [setFilterAttributes]
  );

  const generateQueryString = (filters: FiltersOffers, tab: string | null): string => {
    const { search, platforms, sort, limit } = filters;

    const params = new URLSearchParams();
    const selectedPlatforms = Object.keys(platforms)
      .filter((key) => platforms[key as keyof Platforms])
      .join(',');

    if (search) params.append('search', search);
    if (selectedPlatforms) params.append('platform', selectedPlatforms);
    if (sort) params.append('sort', sort);
    if (limit) params.append('limit', limit.toString());
    if (offset) params.append('offset', offset.toString());

    if (tab === 'game' || tab === 'other') {
      params.append('type', tab);
    }

    return params.toString();
  };

  const scrollHandler = () => {
    if (!listOffersContainerRef.current) return;
    const rect = listOffersContainerRef.current.getBoundingClientRect();
    const isBottomVisible = rect.bottom <= window.innerHeight + 100;
    if (isBottomVisible
      && totalCountRef.current > listOffersRef.current.length
      && listOffersRef.current.length && !fetchingRef.current) {
      setOffset(offsetRef.current + filterAttributes.limit);
      setFetching(true);
      setDisplayLoading(true);
    }
  };

  const handleTabChange = (newTab: string) => {
    if (newTab === 'my_offers') {
      router.push('/dashboard/my-offers');
      return;
    }

    const newUrl = newTab === 'all'
      ? '/dashboard/offers'
      : `/dashboard/offers?tab=${newTab}`;

    router.replace(newUrl);

    setListOffers([]);
    setOffset(0);
    setFetching(true);
  };

  return (
    <Box component="main" display="flex" flexDirection="column" flex={1}>
      <OffersTabs
        currentTab={tab || 'all'}
        onTabChange={handleTabChange}
      />
      <FilterSection
        updateFilters={updateFilters}
        titleText={t('filter_offer.all_offers')}
        includeSearch={true}
        includeSort={true}
        atLeastOnePlatform={true}
      />
      <Box component="section" display="flex" flexDirection="column" flex={1}>
        {(!fetching || listOffers.length > 0) &&
          <OfferList ListCard={listOffers} ref={listOffersContainerRef} />
        }
        <StyledLoadingBox displayloading={displayloading}>
          <HypeCircularProgress width="50px" height="50px" />
        </StyledLoadingBox>
      </Box>
    </Box>
  );
}
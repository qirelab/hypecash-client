'use client';
import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import MyOffersSection from '@/components/MyOffersSection/MyOffersSection';
import RewardSection from '@/components/MyOffersSection/RewardSection/RewardSection';
import OffersTabs from '@/components/Offers/OffersTabs/OffersTabs';
import { OfferShortInfo } from '@/components/MyOffersSection/MyOffersSection.style';
import { handleGetUserOffers } from '@/api/user';
import { handleOfferFetch } from '@/api/offer';
import { OfferDetailsProps } from '@/components/MyOffersSection/RewardSection/RewardSection.style';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import { socketEvents } from '@/utils/socketEvents';
import { StyledDesktopHeading, StyledHypeButton, StyledMyOffersContainer } from './page.styles';

export default function MyOffersPage() {
  const t = useTranslations();
  const router = useRouter();
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
  const [offers, setOffers] = useState<OfferShortInfo[]>([]);
  const [offerDetails, setOfferDetails] = useState<OfferDetailsProps>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingDetails, setIsLoadingDetails] = useState<boolean>(true);
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);

  const fetchOffers = async (append = false) => {
    if (total === offers.length && total !== 0) return;
    if (!append) setIsLoading(true);
    try {
      const response = await handleGetUserOffers(offset, 15);
      const newOffers = response.data.data;
      const totalOffers = response.data.meta.total;

      setTotal(totalOffers);
      setOffers(prev => {
        const updatedOffers = append ? [...prev, ...newOffers] : newOffers;
        if (!append && updatedOffers.length > 0 && !selectedOffer) {
          setSelectedOffer(updatedOffers[0].id);
        }
        return updatedOffers;
      });

      setOffset(prev => prev + 10);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreOffers = () => {
    if (!isLoading) fetchOffers(true);
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  useEffect(() => {
    const fetchOfferDetails = async (id: string) => {
      if (!selectedOffer) return;
      try {
        setIsLoadingDetails(true);
        const response = await handleOfferFetch(id);
        setOfferDetails(response.data);
      } finally {
        setIsLoadingDetails(false);
      }
    };

    const handleOfferUpdated = (offerId: string) => {
      if (selectedOffer && selectedOffer === offerId) {
        fetchOfferDetails(selectedOffer);
      }
    };

    socketEvents.on('offer:updated', handleOfferUpdated);

    if (selectedOffer) {
      fetchOfferDetails(selectedOffer);
    }
    return () => {
      socketEvents.off('offer:updated', handleOfferUpdated);
    };
  }, [selectedOffer]);

  const handleTabChange = (tab: string) => {
    if (tab === 'my_offers') return;

    if (tab === 'all') {
      router.push('/dashboard/offers');
    } else {
      router.push(`/dashboard/offers?tab=${tab}`);
    }
  };

  return (
    <Box component="main" display="flex" flex={1} flexDirection="column">
      <StyledDesktopHeading variant="h5" paddingY="40px">
        {t('my_offers')}
      </StyledDesktopHeading>
      <OffersTabs onTabChange={handleTabChange} currentTab="my_offers" />
      {isLoading ? (
        <Box display="flex" justifyContent="center" padding="40px">
          <HypeCircularProgress width="50px" height="50px" />
        </Box>
      ) : (
        <StyledMyOffersContainer>
          <MyOffersSection
            width="100%"
            offers={offers}
            display="flex"
            alignItems="center"
            selectedOffer={selectedOffer}
            onSelectOffer={setSelectedOffer}
            onScrollEnd={loadMoreOffers}
          />
          {selectedOffer && (
            isLoadingDetails || !offerDetails ? (
              <Box display="flex" justifyContent="center" padding="40px">
                <HypeCircularProgress width="50px" height="50px" />
              </Box>
            ) : (
              <RewardSection
                id={offerDetails.id}
                status={offerDetails.status}
                name={offerDetails.name}
                image={offerDetails.image}
                price={offerDetails.price}
                isAndroid={offerDetails.isAndroid}
                isDesktop={offerDetails.isDesktop}
                isIos={offerDetails.isIos}
                tasks={offerDetails.tasks}
                gameId={offerDetails.gameId} //must deleted, only for test
              />
            )
          )}
          {offers.length > 0 && (
            <StyledHypeButton
              variant="text"
              color="success"
              fullWidth
            >
              More details
            </StyledHypeButton>
          )}
        </StyledMyOffersContainer>
      )}
    </Box>
  );
}
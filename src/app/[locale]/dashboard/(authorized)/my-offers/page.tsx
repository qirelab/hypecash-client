'use client';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import MyOffersSection from '@/components/MyOffersSection/MyOffersSection';
import RewardSection from '@/components/MyOffersSection/RewardSection/RewardSection';
import { OfferShortInfo } from '@/components/MyOffersSection/MyOffersSection.style';
import { handleGetUserOffers } from '@/api/user';
import { handleOfferFetch } from '@/api/offer';
import { OfferDetailsProps } from '@/components/MyOffersSection/RewardSection/RewardSection.style';
import { socketEvents } from '@/utils/socketEvents';

export default function MyOffersPage() {
  const t = useTranslations();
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

  return (
    <Box component="main">
      <Typography fontSize="20px" fontWeight={900} textTransform="uppercase" paddingY="40px">
        {t('my_offers')}
      </Typography>
      {isLoading ? (
        <Box display="flex" justifyContent="center" padding="40px">
          <CircularProgress />
        </Box>
      ) : (
        <Box
          bgcolor="#4D54924D"
          borderRadius="20px 20px 0 0"
          padding="40px 0 40px 40px"
          display="flex"
          flexDirection="column"
          gap="40px"
        >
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
                <CircularProgress />
              </Box>
            ) : (
              <RewardSection
                padding="0 40px 0 0"
                id={offerDetails.id}
                status={offerDetails.status}
                name={offerDetails.name}
                image={offerDetails.image}
                price={offerDetails.price}
                isAndroid={offerDetails.isAndroid}
                isDesktop={offerDetails.isDesktop}
                isIos={offerDetails.isIos}
                tasks={offerDetails.tasks}
              />
            )
          )}
        </Box>
      )}
    </Box>
  );
}
'use client';
import { Box, Typography } from '@mui/material';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { AxiosError } from 'axios';
import { useDispatch } from 'react-redux';
import { RocketLaunch, Star } from '@/icons';
import { closeModal, openModal } from '@/store/slice/modal';
import QROfferPopup from '@/components/Offers/QROfferPopup/QROfferPopup';
import { useUtils } from '@/utils/utils';
import { handleOfferFetch } from '@/api/offer';
import { useDeviceDetect } from '@/hooks/use-device-detect';
import { useSession } from '@/hooks/use-session';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { OfferWithTasks } from '../OfferCard/OfferCard.styles';
import TaskSection from './TaskSection/TaskSection';
import {
  OfferDetailsProps,
  StyledBackgroundContainer,
  StyledButton,
  StyledContainer,
  StyledImageContainer,
  StyledLoadingContainer,
} from './OfferDetailsPopup.styles';
import InfoSection from './InfoSection/InfoSection';
import MoreInfoSection from './MoreInfoSection/MoreInfoSection';

const OfferDetailsPopup: React.FC<OfferDetailsProps> = ({
  id, hiddenDetails = false,
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { useIsVisible } = useUtils();
  const buttonRef = useRef(null);
  const isVisible = useIsVisible(buttonRef);
  const { user } = useSession();
  const {
    isAndroid: isDeviceAndroid, isIOS: isDeviceIOS,
    isDesktop: isDeviceDesktop,
  } = useDeviceDetect();
  const [loading, setLoading] = useState(true);
  const [offer, setOffer] = useState<OfferWithTasks | null>(null);
  const apiUrl = `${process.env.NEXT_PUBLIC_SERVER}/offers/${id}/redirect/users/${user?.uid}`;

  const items = useMemo(() => {
    if (!offer) return [];
    return [
      { label: t('status'), content: t(offer.status) },
      { label: t('category'), content: offer.type.charAt(0).toUpperCase() + offer.type.slice(1) },
      { label: t('provider'), content: offer.partner },
    ];
  }, [offer, t]);

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data } = await handleOfferFetch(id);
        if (mounted) {
          setOffer(data);
          setLoading(false);
        }
      } catch (error) {
        if (error instanceof AxiosError) {
          showSnackbar(error.response?.data?.message || error.message, 'error');
        }
        if (mounted) dispatch(closeModal('offer-details-popup'));
      }
    };
    if (id) {
      fetchData();
    }
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleOpenOffer = () => {
    if (!user || !offer) return;
    if ((isDeviceDesktop && offer.isDesktop) ||
      (isDeviceAndroid && offer.isAndroid) ||
      (isDeviceIOS && offer.isIos)) {
      window.open(apiUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    dispatch(openModal({
      content: (
        <QROfferPopup
          name={offer.name}
          description={offer.description}
          price={offer.price}
          image={offer.image}
          apiUrl={apiUrl}
          isAndroid={offer.isAndroid}
          isDesktop={offer.isDesktop}
          isIos={offer.isIos}
        />
      ),
      id: 'qr-offer',
    }));
  };

  if (loading || !offer) {
    return (
      <StyledLoadingContainer>
        <HypeCircularProgress width="50px" height="50px" />
      </StyledLoadingContainer>
    );
  }

  return (
    <StyledContainer>
      <Typography variant="h6" fontWeight={900} textTransform="uppercase">{offer.name}</Typography>
      <StyledBackgroundContainer>
        <StyledImageContainer iconURL={offer.image} />
      </StyledBackgroundContainer>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" fontWeight={900}>${offer.price / 1000}</Typography>
        <Box display="flex" flexDirection="column" gap="10px">
          <Typography variant="subtitle2" fontWeight={500} color="primary.light" align="right">
            {t('popularity_score')}
          </Typography>
          <Box display="flex" gap="5px">
            {[...Array(5)].map((_, index) => (
              <Star key={index} size="20px" fill={index < Math.round(offer.popularity) ? '#EFC045' : '#EFC04580'} />
            ))}
          </Box>
        </Box>
      </Box>
      <StyledButton
        ref={buttonRef}
        variant="contained"
        color="success"
        startIcon={<RocketLaunch size="20px" />}
        onClick={handleOpenOffer}
      >
        {t('earn')}
      </StyledButton>
      <Box display="flex" flexDirection="column" gap="10px" flexGrow={1}>
        <Typography variant="h6" fontWeight={700}>{t('reward')}</Typography>
        {offer.tasks.map(({ id, price, description, status: taskStatus }) => (
          <TaskSection
            key={id} offerStatus={offer.status}
            price={price} description={description}
            status={taskStatus} isOfferDetailsPopup />
        ))}
      </Box>
      {!hiddenDetails && (
        <Box
          display="flex"
          flexDirection="column"
          gap="20px"
        >
          <InfoSection title={t('description')} description={offer.description} />
          <MoreInfoSection title={t('more_info')} items={items} />
          <InfoSection title={t('steps')} description={offer.requirements} />
          {!isVisible && (
            <Box
              position="sticky"
              bottom={0}
              left={0}
              width="100%"
              zIndex={1000}
              paddingBottom="10px"
            >
              <StyledButton
                variant="contained"
                color="success"
                startIcon={<RocketLaunch size="20px" />}
                onClick={handleOpenOffer}
              >
                {t('earn')}
              </StyledButton>
            </Box>
          )}
        </Box>
      )}
    </StyledContainer>
  );
};

export default OfferDetailsPopup;

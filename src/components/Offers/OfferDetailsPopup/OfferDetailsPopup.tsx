'use client';
import { Box, Typography } from '@mui/material';
import React, { useMemo, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { RocketLaunch, Star } from '@/icons';
import { openModal } from '@/store/slice/modal';
import QROfferPopup from '@/components/Offers/QROfferPopup/QROfferPopup';
import { useUtils } from '@/utils/utils';
import { useDeviceDetect } from '@/hooks/use-device-detect';
import { useSession } from '@/hooks/use-session';
import TaskSection from './TaskSection/TaskSection';
import {
  OfferDetailsProps,
  StyledBackgroundContainer,
  StyledButton,
  StyledContainer,
  StyledImageContainer,
} from './OfferDetailsPopup.styles';
import InfoSection from './InfoSection/InfoSection';
import MoreInfoSection from './MoreInfoSection/MoreInfoSection';

const OfferDetailsPopup: React.FC<OfferDetailsProps> = ({
  name, image, price, popularity, tasks, id,
  description, provider, status, type, requirements,
  isAndroid, isDesktop, isIos, hiddenDetails = false,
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
  const apiUrl = `${process.env.NEXT_PUBLIC_SERVER}/offers/${id}/redirect/users/${user?.uid}`;

  const items = useMemo(() => [
    {
      label: t('status'),
      content: t(status),
    },
    { label: t('category'), content: type.charAt(0).toUpperCase() + type.slice(1) },
    { label: t('provider'), content: provider },
  ], [status, type, provider]);
  const handleOpenOffer = () => {
    if (!user) return;
    if ((isDeviceDesktop && isDesktop) ||
      (isDeviceAndroid && isAndroid) ||
      (isDeviceIOS && isIos)) {
      window.open(apiUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    dispatch(openModal({
      content: (
        <QROfferPopup
          name={name}
          description={description}
          price={price}
          image={image}
          apiUrl={apiUrl}
          isAndroid={isAndroid}
          isDesktop={isDesktop}
          isIos={isIos}
        />
      ),
      id: 'qr-offer',
    }));
  };

  return (
    <StyledContainer>
      <Typography variant="h6" fontWeight={900} textTransform="uppercase">{name}</Typography>
      <StyledBackgroundContainer>
        <StyledImageContainer iconURL={image} />
      </StyledBackgroundContainer>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" fontWeight={900}>${price / 1000}</Typography>
        <Box display="flex" flexDirection="column" gap="10px">
          <Typography variant="subtitle2" fontWeight={500} color="primary.light" align="right">
            {t('popularity_score')}
          </Typography>
          <Box display="flex" gap="5px">
            {[...Array(5)].map((_, index) => (
              <Star key={index} size="20px" fill={index < Math.round(popularity) ? '#EFC045' : '#EFC04580'} />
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
        {tasks.map(({ id, price, description, status: taskStatus }) => (
          <TaskSection key={id} offerStatus={status} price={price} description={description} status={taskStatus} />
        ))}
      </Box>
      {!hiddenDetails && (
        <Box
          display="flex"
          flexDirection="column"
          gap="20px"
        >
          <InfoSection title={t('description')} description={description} />
          <MoreInfoSection title={t('more_info')} items={items} />
          <InfoSection title={t('steps')} description={requirements} />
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

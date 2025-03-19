import { Box, Typography } from '@mui/material';
import React, { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { RocketLaunch, Star } from '@/icons';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { openModal } from '@/store/slice/modal';
import QROfferPopup from '@/components/Offers/QROfferPopup/QROfferPopup';
import TaskSection from './TaskSection/TaskSection';
import { OfferDetailsProps, StyledBackgroundContainer, StyledImageContainer } from './OfferDetailsPopup.styles';
import InfoSection from './InfoSection/InfoSection';
import MoreInfoSection from './MoreInfoSection/MoreInfoSection';

const OfferDetailsPopup: React.FC<OfferDetailsProps> = ({
  name, image, price, popularity, tasks, gameUrl,
  description, provider, status, type, requirements,
  isAndroid, isDesktop, isIos,
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const items = useMemo(() => [
    {
      label: t('status'),
      content: t(status),
    },
    { label: t('category'), content: type.charAt(0).toUpperCase() + type.slice(1) },
    { label: t('provider'), content: provider },
  ], [status, type, provider]);
  const handleOpenOffer = () => {
    dispatch(openModal({
      content: (
        <QROfferPopup
          name={name}
          description={description}
          price={price}
          image={image}
          gameUrl={gameUrl}
          isAndroid={isAndroid}
          isDesktop={isDesktop}
          isIos={isIos}
        />
      ),
      id: 'qr-offer',
    }));
  };

  return (
    <Box width="520px" display="flex" padding="20px" flexDirection="column" gap="20px">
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
      <HypeButton
        variant="contained"
        color="success"
        height="48px"
        fontSize="14px"
        texttransform="uppercase"
        startIcon={<RocketLaunch size="20px" />}
        onClick={handleOpenOffer}
      >
        {t('earn')}
      </HypeButton>
      <Box display="flex" flexDirection="column" gap="10px">
        <Typography variant="h6" fontWeight={700}>{t('reward')}</Typography>
        {tasks.map(({ id, price, description }) => (
          <TaskSection key={id} price={price} description={description} />
        ))}
      </Box>
      <InfoSection title={t('description')} description={description} />
      <MoreInfoSection title={t('more_info')} items={items} />
      <InfoSection title={t('steps')} description={requirements} />
    </Box>
  );
};

export default OfferDetailsPopup;

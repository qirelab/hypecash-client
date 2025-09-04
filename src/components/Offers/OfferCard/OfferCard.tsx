'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { AxiosError, AxiosResponse } from 'axios';
import { Typography, Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { AndroidLogo, AppleLogo, ArrowRight, Desktop, Play, Star } from '@/icons';
import { handleOfferFetch } from '@/api/offer';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeChip from '@/components/Common/HypeChip/HypeChip';
import { openModal } from '@/store/slice/modal';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import OfferDetailsPopup from '@/components/Offers/OfferDetailsPopup/OfferDetailsPopup';
import { useAuthStore } from '@/hooks/use-auth-store';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';
import {
  OfferCardProps, OfferWithTasks, StyledCardContainer, StyledCardMedia, StyledHoverContainer,
  StyledIconContainer, StyledPlayButton,
  StyledStartPlayText,
  StyledTypography,
} from './OfferCard.styles';

const OfferCard: React.FC<OfferCardProps> = ({
  id, name, type, price, rating, image, isDesktop, isAndroid, isIos, withbutton, ...props
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { user } = useAuthStore();
  const handleCardClick = async () => {
    try {
      if (!user) {
        dispatch(openModal({ content: <SignUpPopup />, id: 'signup-popup', withoutBackButton: true, fullScreenOnMobile: true }));
        return;
      }
      const { data }: AxiosResponse<OfferWithTasks> = await handleOfferFetch(id);
      if (!data) {
        return;
      }
      const {
        name, image, price, popularity, gameUrl, tasks,
        description, requirements, type,
        status, partner, isAndroid, isIos, isDesktop, id: offerId,
      } = data;
      dispatch(openModal({
        content: <OfferDetailsPopup
          id={offerId}
          name={name}
          image={image}
          price={price}
          popularity={popularity}
          gameUrl={gameUrl}
          tasks={tasks}
          description={description}
          requirements={requirements}
          type={type}
          status={status}
          provider={partner}
          isAndroid={isAndroid}
          isDesktop={isDesktop}
          isIos={isIos}
          hiddenDetails={false}
        />,
        id: 'offer-details-popup',
        fullScreenOnMobile: true,
        withoutBackButton: true,
      }));
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    }
  };
  return (
    <StyledCardContainer onClick={handleCardClick} withbutton={withbutton} {...props}>
      <StyledCardMedia backgroundimage={image}>
        {(isAndroid || isIos || isDesktop) && !withbutton && (
          <StyledIconContainer>
            {isAndroid && <AndroidLogo size="20px" fill="white" />}
            {isIos && <AppleLogo size="20px" fill="white" />}
            {isDesktop && <Desktop size="20px" fill="white" />}
          </StyledIconContainer>
        )}
        {!withbutton && (
          <StyledHoverContainer>
            <StyledPlayButton className="play-button">
              <Play size="24px" fill="#91FF4D" />
            </StyledPlayButton>
            <StyledStartPlayText color="success" variant="subtitle1" fontWeight={500}>
              {t('start_game')}
            </StyledStartPlayText>
          </StyledHoverContainer>
        )}
      </StyledCardMedia>
      <Box display="flex" flexDirection="column" gap="5px">
        <StyledTypography variant="subtitle1" fontWeight={700} lineHeight="22px">
          {name}
        </StyledTypography>
        {!withbutton && (
          <StyledTypography
            variant="body2"
            color="text.secondary"
            fontWeight={500}
            lineHeight="19px"
          >
            {type}
          </StyledTypography>
        )}
      </Box>
      <Box display="flex" flexDirection="row" justifyContent="space-between" alignItems="center">
        {withbutton ? (
          <HypeChip
            label={`$${price.toFixed(2)}`}
            size="medium"
            backgroundcolor="#4E548A"
            textcolor="white"
            height="28px"
            width="60px"
            padding="4px"
          />
        ) : (
          <StyledTypography variant="subtitle1" fontWeight={700} lineHeight="22px">
            ${(price / 1000).toFixed(2)}
          </StyledTypography>
        )}
        {rating && (
          <Box display="flex" flexDirection="row" gap="5px" alignItems="center">
            <Star size="16px" fill="#A7B1F4" />
            <Typography variant="subtitle1" fontWeight={700} lineHeight="22px">
              {rating.toFixed(1)}
            </Typography>
          </Box>
        )}
        {withbutton && (
          <Box display="flex" flexDirection="row" gap="5px" alignItems="center">
            <HypeButton
              startIcon={<ArrowRight size="20px" />}
              color="success" variant="contained"
              borderradius="8px"
              width="28px"
              height="28px"
            />
          </Box>
        )}
      </Box>
    </StyledCardContainer>
  );
};

export default OfferCard;
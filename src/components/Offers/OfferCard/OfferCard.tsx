import React from 'react';
import { Typography, Box } from '@mui/material';
import { AndroidLogo, AppleLogo, ArrowRight, Desktop, Play, Star } from '@/icons';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeChip from '@/components/Common/HypeChip/HypeChip';
import {
  OfferCardProps, StyledCardContainer, StyledCardMedia, StyledHoverContainer,
  StyledIconContainer, StyledPlayButton,
  StyledTypography,
} from './OfferCard.styles';

const OfferCard: React.FC<OfferCardProps> = ({
  name, type, price, rating, image, isDesktop, isAndroid, isIos, withButton,
}) => {
  const handleCardClick = () => {
    console.log('Card clicked');
  };
  return (
    <StyledCardContainer onClick={handleCardClick} withButton>
      <StyledCardMedia backgroundimage={image}>
        {(isAndroid || isIos || isDesktop) && !withButton && (
          <StyledIconContainer>
            {isAndroid && <AndroidLogo size="20px" fill="white" />}
            {isIos && <AppleLogo size="20px" fill="white" />}
            {isDesktop && <Desktop size="20px" fill="white" />}
          </StyledIconContainer>
        )}
        {!withButton && (
          <StyledHoverContainer>
            <StyledPlayButton>
              <Play size="24px" fill="#91FF4D" />
            </StyledPlayButton>
            <Typography color="success" variant="subtitle1" fontWeight={500}>
              Start game
            </Typography>
          </StyledHoverContainer>
        )}
      </StyledCardMedia>
      <Box display="flex" flexDirection="column" gap="5px">
        <StyledTypography variant="subtitle1" fontWeight={700} lineHeight="22px">
          {name}
        </StyledTypography>
        {!withButton && (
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
        {withButton ? (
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
            ${price.toFixed(2)}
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
        {withButton && (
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
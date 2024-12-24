import React from 'react';
import { Typography, Box } from '@mui/material';
import { AndroidLogo, AppleLogo, Desktop, Play, Star } from '@/icons';
import {
  OfferCardProps, StyledCardContainer, StyledCardMedia, StyledHoverContainer,
  StyledIconContainer, StyledPlayButton,
  StyledTypography,
} from './OfferCard.styles';

const OfferCard: React.FC<OfferCardProps> = ({
  name, type, price, rating, image, isDesktop, isAndroid, isIos,
}) => {
  const handleCardClick = () => {
    console.log('Card clicked');
  };
  return (
    <StyledCardContainer onClick={handleCardClick}>
      <StyledCardMedia backgroundimage={image}>
        {(isAndroid || isIos || isDesktop) && (
          <StyledIconContainer>
            {isAndroid && <AndroidLogo size="20px" fill="white" />}
            {isIos && <AppleLogo size="20px" fill="white" />}
            {isDesktop && <Desktop size="20px" fill="white" />}
          </StyledIconContainer>
        )}
        <StyledHoverContainer>
          <StyledPlayButton>
            <Play size="24px" fill="#91FF4D" />
          </StyledPlayButton>
          <Typography color="success" variant="subtitle1" fontWeight={500}>
            Start game
          </Typography>
        </StyledHoverContainer>
      </StyledCardMedia>
      <Box display="flex" flexDirection="column" gap="5px">
        <StyledTypography variant="subtitle1" fontWeight={700} lineHeight="22px">
          {name}
        </StyledTypography>
        <StyledTypography
          variant="body2"
          color="text.secondary"
          fontWeight={500}
          lineHeight="19px"
        >
          {type}
        </StyledTypography>
      </Box>
      <Box display="flex" flexDirection="row" justifyContent="space-between">
        <StyledTypography variant="subtitle1" fontWeight={700} lineHeight="22px">
          ${price.toFixed(2)}
        </StyledTypography>
        {rating && (
          <Box display="flex" flexDirection="row" gap="5px" alignItems="center">
            <Star size="16px" fill="#A7B1F4" />
            <Typography variant="subtitle1" fontWeight={700} lineHeight="22px">
              {rating.toFixed(1)}
            </Typography>
          </Box>
        )}
      </Box>
    </StyledCardContainer>
  );
};

export default OfferCard;
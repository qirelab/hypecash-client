import React from 'react';
import { Typography, Box } from '@mui/material';
import { AndroidLogo, AppleLogo, Desktop, Play } from '@/icons';
import {
  OfferCardProps, StyledCardContainer, StyledCardMedia, StyledHoverContainer,
  StyledIconContainer, StyledPlayButton,
} from './OfferCard.styles';

const OfferCard: React.FC<OfferCardProps> = ({
  name, type, price, image, isDesktop, isAndroid, isIos,
}) => {
  const handleCardClick = () => {
    console.log('Card clicked');
  };
  return (
    <StyledCardContainer onClick={handleCardClick}>
      <StyledCardMedia backgroundimage={image}>
        <StyledIconContainer>
          {isAndroid && <AndroidLogo size="20px" fill="white" />}
          {isIos && <AppleLogo size="20px" fill="white" />}
          {isDesktop && <Desktop size="20px" fill="white" />}
        </StyledIconContainer>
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
        <Typography variant="subtitle1" fontWeight={700} lineHeight="22px">
          {name}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          fontWeight={500}
          lineHeight="19px"
        >
          {type}
        </Typography>
      </Box>
      <Typography variant="subtitle1" fontWeight={700} lineHeight="22px">
        ${price.toFixed(2)}
      </Typography>
    </StyledCardContainer>
  );
};

export default OfferCard;
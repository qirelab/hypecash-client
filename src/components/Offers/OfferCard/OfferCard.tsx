import React from 'react';
import { Typography, Box } from '@mui/material';
import { AndroidLogo, AppleLogo, Desktop, Play } from '@/icons';
import {
  OfferCardProps, StyledCardContainer, StyledCardMedia, StyledHoverContainer,
  StyledIconContainer, StyledPlayButton,
} from './OfferCard.styles';

const OfferCard: React.FC<OfferCardProps> = ({
  name, other, price, image, isDesktop, isAndroid, isIos,
}) => {
  const handleCardClick = () => {
    console.log('Card clicked');
  };
  return (
    <StyledCardContainer
      display="flex"
      flexDirection="column"
      gap="10px"
      boxShadow="4px 4px 9px rgba(0, 0, 0, 0.09)"
      width="160px"
      borderRadius="16px"
      padding="12px"
      onClick={handleCardClick}
    >
      <StyledCardMedia backgroundimage={image}>
        <StyledIconContainer>
          {isAndroid && <AndroidLogo size="20px" fill="white" />}
          {isIos && <AppleLogo size="20px" fill="white" />}
          {isDesktop && <Desktop size="20px" fill="white" />}
        </StyledIconContainer>
        <StyledHoverContainer
          display="flex"
          flexDirection="column"
          position="absolute"
          width="100%"
          height="100%"
          zIndex="1"
          justifyContent="center"
          alignItems="center"
          gap="10px"
        >
          <StyledPlayButton
            border="1px solid #91FF4D"
            borderRadius="50%"
            width="60px"
            height="60px"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Play size="24px" fill="#91FF4D" />
          </StyledPlayButton>
          <Typography color="success" variant="subtitle1" fontWeight={500}>
            Start game
          </Typography>
        </StyledHoverContainer>
      </StyledCardMedia>
      <Box display="flex" flexDirection="column" gap="5px">
        <Typography variant="subtitle1" fontWeight={700} lineHeight="21.82px">
          {name}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          fontWeight={500}
          lineHeight="19.1px"
        >
          {other}
        </Typography>
      </Box>
      <Typography variant="subtitle1" fontWeight={700} lineHeight="21.82px">
        ${price.toFixed(2)}
      </Typography>
    </StyledCardContainer>
  );
};

export default OfferCard;
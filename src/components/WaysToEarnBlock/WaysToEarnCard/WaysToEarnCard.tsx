import React from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import {
  StyledBackgroundContainer,
  StyledContentContainer,
  StyledImageContainer,
  WaysToEarnCardProps,
} from './WaysToEarnCard.styles';

const WaysToEarnCard: React.FC<WaysToEarnCardProps> = (
  { title, description, imagesrc }
) => {
  const t = useTranslations();
  return (
    <StyledBackgroundContainer>
      <StyledContentContainer>
        <StyledImageContainer>
          <img src={imagesrc} alt="paypal" />
        </StyledImageContainer>
        <Typography
          fontWeight={700}
          fontSize={20}
          lineHeight="27px"
          textAlign="center"
        >
          {t(`${title}`)}
        </Typography>
        <Typography
          fontWeight={500}
          fontSize={16}
          lineHeight="22px"
          textAlign="center"
          color="#A7B1F4"
        >
          {t(`${description}`)}
        </Typography>
      </StyledContentContainer>
    </StyledBackgroundContainer>
  );
};

export default WaysToEarnCard;
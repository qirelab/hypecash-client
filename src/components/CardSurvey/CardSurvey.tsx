'use client';
import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Play, Star } from '@/icons';
import { useUtils } from '@/utils/utils';
import { StyledHoverContainer } from '../CardWithRating/CardWithRating.styles';
import {
  CardSurveyProps,
  StyledBackgroundContainer,
  StyledBonusContainer,
  StyledImageContainer,
  StyledPlayIconContainer,
  StyledPriceText,
} from './CardSyrvey.styles';

const CardSurvey: React.FC<CardSurveyProps> = (
  { href,
    hoverTitle = 'start_survey',
    title,
    time,
    bonus = 50,
    rating = 5,
    price = 100,
    ...props }) => {
  const { calculatePrice, getCompletionTime } = useUtils();
  const currentPrice = price / 1000;
  const t = useTranslations('');
  return (
    <StyledBackgroundContainer {...props}>
      <StyledImageContainer backgroundimage={href}>
        {bonus &&
          <StyledBonusContainer>
            <Typography fontSize="16px" fontWeight={900} color="#91FF4D" width="100%" textAlign="center">
              {bonus > 0 ? `+${bonus * 100}%` : `${bonus * 100}%`}
            </Typography>
          </StyledBonusContainer>
        }
        <StyledHoverContainer>
          <StyledPlayIconContainer>
            <Play size="24px" fill="#91FF4D" />
          </StyledPlayIconContainer>
          <Typography fontSize="14px" fontWeight={500} color="#91FF4D">
            {t(hoverTitle)}
          </Typography>
        </StyledHoverContainer>
      </StyledImageContainer>
      <Typography fontWeight={700} fontSize="16px" width="100%" textAlign="left" marginTop="8px">
        {title}
      </Typography>
      <Typography
        color="#A7B1F4" fontWeight={500} marginTop="2px"
        fontSize="14px" width="100%"
        textAlign="left" textTransform="lowercase">
        {getCompletionTime(time)}
      </Typography>
      <Box marginTop="10px" display="flex" justifyContent="space-between" alignItems="center" width="100%">
        <StyledPriceText bonus={bonus}>
          ${currentPrice.toFixed(2)}
        </StyledPriceText>
        {bonus ?
          <Typography fontWeight={700} fontSize="16px" color="#91FF4D">
            ${calculatePrice(currentPrice, bonus).toFixed(2)}
          </Typography> :
          <Box display="flex" alignItems="center" gap="2px">
            <Star size="16px" fill="#EFC045" />
            <Typography fontWeight={700} fontSize="16px">
              {Math.round(rating)}
            </Typography>
          </Box>
        }
      </Box>
    </StyledBackgroundContainer>
  );
};

export default CardSurvey;

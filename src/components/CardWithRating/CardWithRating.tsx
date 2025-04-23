import React from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { Play, Star } from '@/icons';
import { openModal } from '@/store/slice/modal';
import { useSession } from '@/hooks/use-session';
import OfferPartnerPopup from '../OfferPartnerPopup/OfferPartnerPopup';
import {
  CardWithRatingProps,
  StyledBackgroundContainer,
  StyledBonusContainer,
  StyledHoverContainer,
  StyledImageContainer,
  StyledPlayIconContainer,
} from './CardWithRating.styles';

const CardWithRating: React.FC<CardWithRatingProps> = (
  { title,
    hoverTitle = 'start_offer',
    href,
    rating = 4.2,
    bonus,
    linkHref,
    partnerUrl,
    ...props
  }) => {
  const t = useTranslations('');
  const dispatch = useDispatch();
  const { user } = useSession();

  const handleCardClick = () => {
    if (!user || !linkHref || !partnerUrl) {
      return;
    }
    dispatch(openModal({
      content: <OfferPartnerPopup
        title={title}
        linkHref={linkHref}
        partnerUrl={partnerUrl.replace('[userID]', user.uid)} />,
      id: 'offer-partner',
    }));
  };

  return (
    <StyledBackgroundContainer onClick={handleCardClick} {...props}>
      <StyledImageContainer>
        {bonus != null && bonus !== 0 &&
          <StyledBonusContainer>
            <Typography fontSize="16px" fontWeight={900} color="#91FF4D">
              {bonus > 0 ? `+${bonus * 100}` : `${bonus * 100}`}%
            </Typography>
          </StyledBonusContainer>
        }
        <img src={href} alt="icon" />
        <StyledHoverContainer>
          <StyledPlayIconContainer>
            <Play size="24px" fill="#91FF4D" />
          </StyledPlayIconContainer>
          <Typography fontSize="14px" fontWeight={500} color="#91FF4D">
            {t(hoverTitle)}
          </Typography>
        </StyledHoverContainer>
      </StyledImageContainer>
      <Typography fontWeight={700} fontSize="16px" marginTop="10px">
        {title}
      </Typography>
      <Box display="flex" gap="5px" marginTop="7px">
        {[...Array(5)].map((_, index) => (
          <Star key={index} size="20px" fill={index < Math.round(rating) ? '#EFC045' : '#EFC04580'} />
        ))}
      </Box>
    </StyledBackgroundContainer>
  );
};

export default CardWithRating;

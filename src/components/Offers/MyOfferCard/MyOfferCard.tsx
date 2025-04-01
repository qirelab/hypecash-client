import React from 'react';
import { Typography } from '@mui/material';
import { MyOfferCardProps, StyledOfferCardBoxImage, StyledMyOfferCardContainer } from './MyOfferCard.styles';

const MyOfferCard: React.FC<MyOfferCardProps> = ({
  width = '100%',
  maxWidth = '150px',
  title,
  imagesrc,
  selected = false,
  ...props
}) => {
  return (
    <StyledMyOfferCardContainer width={width} maxWidth={maxWidth} {...props} selected={selected}>
      <StyledOfferCardBoxImage imagesrc={imagesrc} />
      <Typography
        lineHeight="22px"
        whiteSpace="nowrap"
        textOverflow="ellipsis"
        overflow="hidden"
        width="100%"
        fontWeight={700}
        fontSize={16}>
        {title}
      </Typography>
    </StyledMyOfferCardContainer>
  );
};

export default MyOfferCard;
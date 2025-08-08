import React from 'react';
import {
  MyOfferCardProps,
  StyledOfferCardBoxImage,
  StyledMyOfferCardContainer,
  StyledOfferCardBoxTitle,
} from './MyOfferCard.styles';

const MyOfferCard: React.FC<MyOfferCardProps> = ({
  width = '100%',
  title,
  imagesrc,
  selected = false,
  ...props
}) => {
  return (
    <StyledMyOfferCardContainer width={width} {...props} selected={selected}>
      <StyledOfferCardBoxImage imagesrc={imagesrc} />
      <StyledOfferCardBoxTitle variant="body1">{title}</StyledOfferCardBoxTitle>
    </StyledMyOfferCardContainer>
  );
};

export default MyOfferCard;
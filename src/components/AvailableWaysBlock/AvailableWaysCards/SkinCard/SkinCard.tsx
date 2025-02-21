import React from 'react';
import { SkinCardProps, StyledContainer } from './SkinCard.styles';

const SkinCard: React.FC<SkinCardProps> = ({ imagesrc, ...props }) => {
  return (
    <StyledContainer {...props}>
      <img src={imagesrc} alt="skin" title="skin" />
    </StyledContainer>
  );
};

export default SkinCard;
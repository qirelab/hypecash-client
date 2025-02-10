import { Typography } from '@mui/material';
import React from 'react';
import { StyledContainer, InfoSectionProps } from './InfoSection.styles';

const InfoSection: React.FC<InfoSectionProps> = ({
  title, description,
}) => {
  return (
    <StyledContainer>
      <Typography variant="h6" fontWeight={700} lineHeight="28px">{title}</Typography>
      <Typography fontWeight={500} color="primary.light">{description}</Typography>
    </StyledContainer>
  );
};

export default InfoSection;

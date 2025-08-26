import React from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { DescriptionCardProps, StyledBonusContainer, StyledContainer, StyledIconContainer } from './DescriptionCard.styles';

const DescriptionCard: React.FC<DescriptionCardProps> = ({ title, bonus, description, imagesrc, ...props }) => {
  const t = useTranslations('');
  return (
    <StyledContainer {...props}>
      {bonus && (
        <StyledBonusContainer>
          <Typography color="#91FF4D" fontWeight={400} fontSize={16}>
            {bonus}
          </Typography>
        </StyledBonusContainer>
      )}
      <StyledIconContainer>
        <img src={imagesrc} alt="brand icon" title="brand icon" />
      </StyledIconContainer>
      <Typography
        textAlign="center"
        fontWeight={700}
        fontSize={20}
        lineHeight="20px"
      >
        {t(`${title}`)}
      </Typography>
      <Typography
        textAlign="center"
        fontWeight={500}
        fontSize={16}
        color="#A7B1F4"
        lineHeight="22px"
      >
        {t(`${description}`)}
      </Typography>
    </StyledContainer>
  );
};

export default DescriptionCard;
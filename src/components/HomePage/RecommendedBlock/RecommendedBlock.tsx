import React from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { StyledBackgroundBox, StyledContainer } from './RecommendedBlock.styles';

const RecommendedBlock: React.FC = () => {
  const t = useTranslations('HomePage.RecommendedBlock');
  return (
    <StyledContainer>
      <Typography variant="h6" fontWeight={700}>{t('recommended_by')}</Typography>
      <StyledBackgroundBox backgroundImage="/images/recommendation1.png"></StyledBackgroundBox>
      <StyledBackgroundBox backgroundImage="/images/recommendation2.png"></StyledBackgroundBox>
      <StyledBackgroundBox backgroundImage="/images/recommendation3.png"></StyledBackgroundBox>
      <StyledBackgroundBox backgroundImage="/images/recommendation4.png"></StyledBackgroundBox>
    </StyledContainer>
  );
};

export default RecommendedBlock;

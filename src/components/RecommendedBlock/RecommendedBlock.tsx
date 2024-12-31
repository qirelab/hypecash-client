import React from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { StyledBackgroundBox, StyledContainer } from './RecommendedBlock.styles';
import { recommendedItems } from './recommendedData';
  
const RecommendedBlock: React.FC = () => {
  const t = useTranslations('home_page.recommended_block');
  return (
    <StyledContainer>
      <Typography variant="h6" fontWeight={700}>{t('recommended_by')}</Typography>
      {recommendedItems.map(({ id, backgroundImage }) => (
        <StyledBackgroundBox
          key={id}
          backgroundImage={backgroundImage}
        />
      ))}
    </StyledContainer>
  );
};

export default RecommendedBlock;

import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { StyledBackgroundBox, StyledContainer } from './RecommendedBlock.styles';
import { recommendedItems } from './recommendedData';

const RecommendedBlock: React.FC = () => {
  const t = useTranslations('recommended_block');
  return (
    <StyledContainer>
      <Typography variant="h6" fontWeight={700}>{t('recommended_by')}</Typography>
      <Box display="flex" justifyContent="center" alignItems="center" gap="10px" width="100%">
        {recommendedItems.map(({ id, logosrc }) => (
          <StyledBackgroundBox
            key={id}
            logosrc={logosrc}
          />
        ))}
      </Box>
    </StyledContainer>
  );
};

export default RecommendedBlock;

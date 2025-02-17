import React from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { FeaturedPartnersSectionProps, StyledContainer } from './FeaturedPartnersSection.styles';
import MotionSection from './MotionSection/MotionSection';

const FeaturedPartnersSection: React.FC<FeaturedPartnersSectionProps> = ({ images }) => {
  const t = useTranslations();

  return (
    <StyledContainer>
      <Typography variant="h6" align="center" fontWeight={700}>{t('featured_partners')}</Typography>
      <MotionSection images={images} />
    </StyledContainer>
  );
};

export default FeaturedPartnersSection;

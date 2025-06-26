'use client';
import React from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import tiers from '@/store/static/Affiliates/TiersList.json';
import { useAuthStore } from '@/hooks/use-auth-store';
import TierCard from '../../TierCard/TierCard';
import { StyledListContainer, StyledTabContainer } from './TierTab.styles';

const TierTab: React.FC = () => {
  const { user } = useAuthStore();
  const t = useTranslations();
  return (
    <StyledTabContainer>
      <Typography fontWeight={500} color="primary.light">{t('reach_the_next_tier')}</Typography>
      <StyledListContainer>
        {tiers.map((tier) => (
          <TierCard key={tier.tierNumber} isActive={tier.tierNumber === user?.tier}{...tier} />
        ))}
      </StyledListContainer>
    </StyledTabContainer>
  );
};

export default TierTab;

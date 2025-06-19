'use client';
import { useTranslations } from 'next-intl';
import { Box, CircularProgress } from '@mui/material';
import ReferralLinkSection from '@/components/Affiliates/ReferralLinkSection/ReferralLinkSection';
import { useAuthStore } from '@/hooks/use-auth-store';
import AffiliatesProfileBlock from '@/components/Affiliates/ProfileBlock/AffiliatesProfileBlock';
import {
  HeaderSection, StyledAffiliatesContainer,
  StyledHeaderTitle, StyledHowItWorksButton,
  StyledWrapper,
} from './page.styles';

export default function AffiliatesPage() {
  const { user } = useAuthStore();
  const t = useTranslations();
  if (!user) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
        <CircularProgress />
      </Box>
    );
  }
  return (
    <StyledAffiliatesContainer component="main">
      <HeaderSection component="section">
        <StyledWrapper>
          <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
            <StyledHeaderTitle>
              {t('affiliates_title')}
            </StyledHeaderTitle>
            <StyledHowItWorksButton variant="contained">
              {t('how_it_works_block.how_it_works')}?
            </StyledHowItWorksButton>
          </Box>
          <AffiliatesProfileBlock />
        </StyledWrapper>
      </HeaderSection>
      <Box component="section" display="flex" justifyContent="center">
        <ReferralLinkSection />
      </Box>
    </StyledAffiliatesContainer>
  );
}

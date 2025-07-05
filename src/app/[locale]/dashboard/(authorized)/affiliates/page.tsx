'use client';
import { useTranslations } from 'next-intl';
import { Box, CircularProgress } from '@mui/material';
import { useRouter } from '@/i18n/routing';
import { useAuthStore } from '@/hooks/use-auth-store';
import AffiliatesProfileBlock from '@/components/Affiliates/ProfileBlock/AffiliatesProfileBlock';
import ReferralLinkBlock from '@/components/Affiliates/ReferralLinkSection/ReferralLinkSection';
import AffiliatesTabs from '@/components/Affiliates/AffiliatesTabs/AffiliatesTabs';
import {
  HeaderSection, StyledAffiliatesContainer,
  StyledHeaderTitle, StyledHowItWorksButton,
  StyledReferralSection,
  StyledTabsContainer,
  StyledWrapper,
} from './page.styles';

export default function AffiliatesPage() {
  const { user } = useAuthStore();
  const t = useTranslations();
  const router = useRouter();
  if (process.env.NEXT_PUBLIC_FEATURE_X_ENABLED !== 'true') {
    router.replace('/');
    return null;
  }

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
      <StyledReferralSection component="section">
        <StyledWrapper>
          <ReferralLinkBlock />
        </StyledWrapper>
      </StyledReferralSection>
      <StyledTabsContainer component="section" marginTop="40px" marginBottom="40px" padding="0 40px">
        <StyledWrapper>
          <AffiliatesTabs />
        </StyledWrapper>
      </StyledTabsContainer>
    </StyledAffiliatesContainer>
  );
}
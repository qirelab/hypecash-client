'use client';
import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import { useAuthStore } from '@/hooks/use-auth-store';
import AffiliatesProfileBlock from '@/components/Affiliates/ProfileBlock/AffiliatesProfileBlock';
import ReferralLinkBlock from '@/components/Affiliates/ReferralLinkSection/ReferralLinkSection';
import AffiliatesTabs from '@/components/Affiliates/AffiliatesTabs/AffiliatesTabs';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import {
  HeaderSection, StyledAffiliatesContainer,
  StyledHeaderTitle, 
  StyledReferralSection,
  StyledTabsContainer,
  StyledWrapper,
} from './page.styles';

export default function AffiliatesPage() {
  const { user } = useAuthStore();
  const t = useTranslations();
  
  if (!user) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
        <HypeCircularProgress width="50px" height="50px" />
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
            {/* ! hidden-functionality - how it works button */}
            {/* <StyledHowItWorksButton variant="contained">
              {t('how_it_works_block.how_it_works')}?
            </StyledHowItWorksButton> */}
          </Box>
          <AffiliatesProfileBlock />
        </StyledWrapper>
      </HeaderSection>
      <StyledReferralSection component="section" id="referral-section"> 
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
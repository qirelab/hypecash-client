'use client';
import { Box } from '@mui/material';
import ReferralLinkSection from '@/components/Affiliates/ReferralLinkSection/ReferralLinkSection';
import { StyledAffiliatesContainer } from './page.styles';

export default function AffiliatesPage() {

  return (
    <StyledAffiliatesContainer component="main">
      <Box component="section" display="flex" justifyContent="center">
        <ReferralLinkSection />
      </Box>
    </StyledAffiliatesContainer>
  );
}

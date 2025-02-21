'use client';
import { Box, CircularProgress } from '@mui/material';
import ReferralLinkSection from '@/components/Affiliates/ReferralLinkSection/ReferralLinkSection';
import { useAuthStore } from '@/hooks/use-auth-store';
import { StyledAffiliatesContainer } from './page.styles';

export default function AffiliatesPage() {
  const { user } = useAuthStore();
  if (!user) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
        <CircularProgress />
      </Box>
    );
  }
  return (
    <StyledAffiliatesContainer component="main">
      <Box component="section" display="flex" justifyContent="center">
        <ReferralLinkSection />
      </Box>
    </StyledAffiliatesContainer>
  );
}

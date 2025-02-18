'use client';
import { Box, CircularProgress } from '@mui/material';
import ReferralLinkSection from '@/components/Affiliates/ReferralLinkSection/ReferralLinkSection';
import { StyledAffiliatesContainer } from './page.styles';
import { useAuthStore } from '@/hooks/use-auth-store';
import { useDispatch } from 'react-redux';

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
    <StyledAffiliatesContainer as="main">
      <Box component="section" display="flex" justifyContent="center">
        <ReferralLinkSection />
      </Box>
    </StyledAffiliatesContainer>
  );
}

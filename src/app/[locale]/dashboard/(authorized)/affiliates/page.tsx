'use client';
import { Box, CircularProgress, Typography } from '@mui/material';
import ReferralLinkSection from '@/components/Affiliates/ReferralLinkSection/ReferralLinkSection';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { HeaderSection, LeftSide, RightSide, StyledAffiliatesContainer, StyledWrapper } from './page.styles';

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
      <HeaderSection component="section" marginBottom="40px">
        <StyledWrapper>
          <Box display="flex" justifyContent="space-between" width="100%">
            <Typography color="#FFF" fontSize="29px" fontWeight="700">
              Affiliates
            </Typography>
            <HypeButton variant="contained" height="42px" fontWeight="700" fontSize="16px" width="127px">
              How it works?
            </HypeButton>
          </Box>
          <Box display="flex" width="100%" gap="20px" marginTop="20px">
            <LeftSide>

            </LeftSide>
            <RightSide flex="1" height="217px">

            </RightSide>
          </Box>
        </StyledWrapper>
      </HeaderSection>
      <Box component="section" display="flex" justifyContent="center" padding="0 40px">
        <StyledWrapper>
          <ReferralLinkSection />
        </StyledWrapper>  
      </Box>
    </StyledAffiliatesContainer>
  );
}

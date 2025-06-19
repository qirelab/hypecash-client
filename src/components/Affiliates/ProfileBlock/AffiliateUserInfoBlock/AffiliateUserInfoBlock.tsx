'use client';
import { useTranslations } from 'next-intl';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useAuthStore } from '@/hooks/use-auth-store';
import { CurrencyCircleDollar } from '@/icons';
import { 
  StyledAvatar, StyledAvatarContainer, 
  StyledAvatarContainerTablet, StyledBackgroundCommission, 
  StyledBackgroundIcon, StyledBackgroundTier, 
  StyledButtonClaim, StyledFlagContainer, StyledName, 
  StyledSealIcon, StyledTierContainer, StyledTierImg, 
  StyledTypographyAvailable, StyledTypographyCommission, 
  StyledTypographyTier, StyledUserInfoContainer,
} from './AffiliateUserInfoBlock.styles';

export default function AffiliateUserInfoBlock() {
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
    <StyledUserInfoContainer>
      <StyledAvatarContainer display="flex" alignItems="center" justifyContent="center">
        <StyledAvatar src={user.avatarUrl} />
      </StyledAvatarContainer>
      <Box display="flex" flex="1" flexDirection="column" overflow="hidden">
        <Box display="flex" gap="10px">
          <StyledAvatarContainerTablet display="flex" alignItems="center" justifyContent="center">
            <StyledAvatar src={user.avatarUrl} />
          </StyledAvatarContainerTablet>
          <Box display="flex" gap="20px" flexDirection="column" flex="1" overflow="hidden">
            <Box display="flex" gap="10px" alignItems="center" width="100%">
              <StyledName>
                {user.name}
              </StyledName>
              <StyledFlagContainer countryCode={user.signUpCountryCode.toLocaleLowerCase()} />
            </Box>
            <StyledTierContainer>
              <Box display="flex" alignItems="center" gap="10px">
                <StyledBackgroundTier>
                  <StyledTierImg src="/images/tier/tier-1.svg" alt="tier" />
                </StyledBackgroundTier>
                <StyledTypographyTier>
                  {t('tier')}
                </StyledTypographyTier>
              </Box>
              <StyledBackgroundCommission>
                <StyledSealIcon size="24px" fill="#91FF4D" />
                <StyledTypographyCommission>5% {t('commission')}</StyledTypographyCommission>
              </StyledBackgroundCommission>
            </StyledTierContainer>
          </Box>
        </Box>
        <Box display="flex" justifyContent="space-between" marginTop="10px">
          <Box display="flex" gap="10px">
            <StyledBackgroundIcon>
              <CurrencyCircleDollar size="24px" fill="#91FF4D" />
            </StyledBackgroundIcon>
            <Box display="flex" flexDirection="column" justifyContent="center">
              <Typography fontWeight="900" fontSize="20px">$0.00</Typography>
              <StyledTypographyAvailable>{t('available')}</StyledTypographyAvailable>
            </Box>
          </Box>
          <StyledButtonClaim
            texttransform="uppercase"
            variant="contained"
            color="success">
            {t('claim')}
          </StyledButtonClaim>
        </Box>
      </Box>
    </StyledUserInfoContainer>
  );
}

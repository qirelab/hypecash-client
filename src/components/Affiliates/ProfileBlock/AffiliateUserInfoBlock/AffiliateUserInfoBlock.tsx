'use client';
import { useState } from 'react';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { useAuthStore } from '@/hooks/use-auth-store';
import { CurrencyCircleDollar } from '@/icons';
import { useUtils } from '@/utils/utils';
import { handleAffiliatesClaimMoney } from '@/api/affiliates';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import {
  AffiliateUserInfoBlockProps,
  StyledAvatar, StyledAvatarContainer,
  StyledAvatarContainerTablet, StyledBackgroundCommission,
  StyledBackgroundIcon, StyledBackgroundTier,
  StyledButtonClaim, StyledFlagContainer, StyledName,
  StyledSealIcon, StyledTierContainer, StyledTierImg,
  StyledTypographyAvailable, StyledTypographyCommission,
  StyledTypographyTier, StyledUserInfoContainer,
} from './AffiliateUserInfoBlock.styles';

const AffiliateUserInfoBlock: React.FC<AffiliateUserInfoBlockProps> = ({ commission, setRefresh }) => {
  const { user } = useAuthStore();
  const { getInfoByTier } = useUtils();
  const t = useTranslations();
  const [isClaiming, setIsClaiming] = useState(false);

  if (!user) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
        <HypeCircularProgress width="50px" height="50px" />
      </Box>
    );
  }

  const { commissionPercent, tierNumber } = getInfoByTier(user.tier);
  const claimedAmount = (commission * commissionPercent) / 100;

  const handleClaimClick = async () => {
    if (isClaiming) return;
    setIsClaiming(true);
    try {
      await handleAffiliatesClaimMoney();
      setRefresh(true);
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    } finally {
      setIsClaiming(false);
    }
  };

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
                  <StyledTierImg src={`/images/tiers/tier${tierNumber}.png`} alt="tier" />
                </StyledBackgroundTier>
                <StyledTypographyTier>
                  {t('tier')}
                </StyledTypographyTier>
              </Box>
              <StyledBackgroundCommission>
                <StyledSealIcon size="24px" fill="#91FF4D" />
                <StyledTypographyCommission>{commissionPercent}% {t('commission')}</StyledTypographyCommission>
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
              <Typography fontWeight="900" fontSize="20px">${(claimedAmount / 1000).toFixed(2)}</Typography>
              <StyledTypographyAvailable>{t('available')}</StyledTypographyAvailable>
            </Box>
          </Box>
          <StyledButtonClaim
            texttransform="uppercase"
            variant="contained"
            color="success"
            onClick={handleClaimClick}
            loading={isClaiming}
            disabled={claimedAmount / 1000 <= 0}
          >
            {t('claim')}
          </StyledButtonClaim>
        </Box>
      </Box>
    </StyledUserInfoContainer>
  );
};

export default AffiliateUserInfoBlock;
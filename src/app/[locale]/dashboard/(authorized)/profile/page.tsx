'use client';
import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Gear } from '@/icons';
import { useAuthStore } from '@/hooks/use-auth-store';
import SettingsPopup from '@/components/Profile/SettingsPopup/SettingsPopup';
import { closeAllModals, openModal } from '@/store/slice/modal';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import ProfileBlock from '@/components/Profile/ProfileBlock/ProfileBlock';
import EarningsProgressSection from '@/components/Profile/EarningsProgressSection/EarningsProgressSection';
import {
  HeaderSection, ProfileInfoSection, ProfileTabSection,
  StyledHeaderContainer, StyledProfileContainer, StyledTypography,
  StyledWrapper,
} from './page.styles';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const t = useTranslations();
  const searchParams = useSearchParams();
  const emailVerified = Boolean(searchParams.get('emailverified'));
  const showedRef = useRef(false);
  const { user } = useAuthStore();

  useEffect(() => {
    if (emailVerified && !showedRef.current) {
      showSnackbar(t('profile_settings.email_verified'), 'success');
      showedRef.current = true;
    }
  }, [emailVerified]);

  if (!user) {
    dispatch(closeAllModals());

    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
        <HypeCircularProgress width="50px" height="50px" />
      </Box>
    );
  }

  return (
    <StyledProfileContainer component="main">
      <HeaderSection component="section">
        <StyledWrapper>
          <StyledHeaderContainer>
            <StyledTypography variant="h1" fontWeight={700}>
              {t('my_profile')}
            </StyledTypography>
            <HypeButton
              onClick={() => dispatch(openModal({ content: <SettingsPopup />, id: 'settings_popup' }))}
              color="success"
              variant="contained"
              width="116px"
              height="44px"
              startIcon={<Gear />}
              textcolor="#91FF4D"
              backgroundcolor="#91FF4D33"
              fontWeight="700"
            >
              {t('settings')}
            </HypeButton>
          </StyledHeaderContainer>
        </StyledWrapper>
      </HeaderSection>
      <ProfileInfoSection component="section">
        <StyledWrapper>
          <ProfileBlock />
        </StyledWrapper>
      </ProfileInfoSection>
      <ProfileTabSection component="section">
        <StyledWrapper>
          <EarningsProgressSection />
        </StyledWrapper>
      </ProfileTabSection>
    </StyledProfileContainer>
  );
}

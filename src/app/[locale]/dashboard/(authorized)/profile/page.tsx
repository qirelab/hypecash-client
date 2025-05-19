'use client';
import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { Box, Typography, CircularProgress } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Gear } from '@/icons';
import LeftSection from '@/components/Profile/LeftSection/LeftSection';
import RightSection from '@/components/Profile/RightSection/RightSection';
import { useAuthStore } from '@/hooks/use-auth-store';
import SettingsPopup from '@/components/Profile/SettingsPopup/SettingsPopup';
import EarningsProgressBlock from '@/components/Profile/EarningsProgressBlock/EarningsProgressBlock';
import { closeAllModals, openModal } from '@/store/slice/modal';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { handleGetUserStats } from '@/api/user';
import { ProfileData, StyledProfileContainer } from './page.styles';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const t = useTranslations();
  const searchParams = useSearchParams();
  const emailVerified = Boolean(searchParams.get('emailverified'));
  const showedRef = useRef(false);
  const { user } = useAuthStore();
  const [profileData, setProfileData] = useState<ProfileData | null>(null);

  const calculateLevelData = (earning: number, threshold: number) => {
    const level = Math.floor(earning / threshold);
    const progress = earning % threshold;
    const percentage = Math.floor((progress / threshold) * 100);
    const coinsToLevelUp = threshold - progress;

    return { level, progress: percentage, coinsToLevelUp };
  };

  useEffect(() => {
    if (emailVerified && !showedRef.current) {
      showSnackbar(t('profile_settings.email_verified'), 'success');
      showedRef.current = true;
    }
  }, [emailVerified]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      const responseStats = await handleGetUserStats();
      const { earnings: { earning, last30days }, countUserReffer, countCompletedOffers } = responseStats.data;
      const { name, avatarUrl, createdAt } = user;
      const nextLevelThreshold = Number(process.env.NEXT_PUBLIC_LEVEL_THRESHOLD);
      const { level, progress, coinsToLevelUp } = calculateLevelData(earning, nextLevelThreshold);

      setProfileData({
        name, avatarUrl, createdAt,
        level, progress, coinsToLevelUp,
        statistic: { earning, last30days, countUserReffer, countCompletedOffers },
      });
    };

    fetchData();
  }, [user]);

  if (!user || !profileData) {
    dispatch(closeAllModals());

    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
        <CircularProgress />
      </Box>
    );
  }

  const {
    name, avatarUrl, createdAt, level,
    progress, coinsToLevelUp, statistic,
  } = profileData;

  return (
    <StyledProfileContainer>
      <Box display="flex" justifyContent="space-between">
        <Typography variant="h1" fontWeight={700} lineHeight="40px">
          {t('my_profile')}
        </Typography>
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
      </Box>
      <Box marginTop="20px" display="grid" gap="20px" gridTemplateColumns="repeat(2, 1fr)">
        <LeftSection
          name={name}
          avatarUrl={avatarUrl}
          createAt={createdAt}
          level={level}
          coinsToLevelUp={coinsToLevelUp}
          progress={progress}
        />
        <RightSection statistic={statistic} />
      </Box>
      <Box marginTop="40px">
        <EarningsProgressBlock />
      </Box>
    </StyledProfileContainer>
  );
}

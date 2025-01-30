'use client';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { Box, Snackbar, Typography, CircularProgress } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Gear } from '@/icons';
import LeftSection from '@/components/Profile/LeftSection/LeftSection';
import RightSection from '@/components/Profile/RightSection/RightSection';
import ProfileStatisticData from '@/store/static/ProfileStatisticSection.json';
import { useAuthStore } from '@/hooks/use-auth-store';
import SettingsPopup from '@/components/Profile/SettingsPopup/SettingsPopup';
import EarningsProgressBlock from '@/components/Profile/EarningsProgressBlock/EarningsProgressBlock';
import EarningsProgress from '@/store/mocks/EarningsProgress.json'; // TODO: The data must be deleted after integration
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import { closeAllModals, openModal } from '@/store/slice/modal';
import { Earnings, StyledProfileContainer } from './page.styles';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const t = useTranslations();
  const searchParams = useSearchParams();
  const emailVerified = Boolean(searchParams.get('emailverified'));
  const [openSnackbar, setOpenSnackbar] = useState(emailVerified);
  const { user } = useAuthStore();

  useEffect(() => {
    if (emailVerified) {
      setOpenSnackbar(true);
    }
  }, [emailVerified]);

  const profileData = useMemo(() => {
    if (!user) return null;

    const {
      name,
      avatarUrl,
      createdAt,
      statistic: { earnings, countUserReffer, countCompletedOffers },
    } = user;

    const profileStatisticDataWithTitle = ProfileStatisticData.map(({ key, subtitle, icon }) => {
      const value =
        key === 'earning' || key === 'last30days'
          ? `$${earnings[key as keyof Earnings]}`
          : key === 'countUserReffer'
            ? countUserReffer
            : countCompletedOffers;

      return {
        title: value.toString(),
        subtitle: subtitle,
        icon: icon,
      };
    });

    const nextLevelThreshold = Number(process.env.NEXT_PUBLIC_LEVEL_THRESHOLD);
    const { earning } = earnings;
    const level = Math.floor(earning / nextLevelThreshold);
    const progress = earning % nextLevelThreshold;
    const progressPercentage = (progress / nextLevelThreshold) * 100;
    const coinsToLevelUp = nextLevelThreshold - progress;

    return {
      name,
      avatarUrl,
      createdAt,
      profileStatisticDataWithTitle,
      level,
      progress: Math.floor(progressPercentage),
      coinsToLevelUp,
    };
  }, [user]);

  if (!user) {
    dispatch(closeAllModals());

    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
        <CircularProgress />
      </Box>
    );
  }

  const { name, avatarUrl, createdAt, profileStatisticDataWithTitle, level, progress, coinsToLevelUp } =
    profileData!;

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
        <RightSection data={profileStatisticDataWithTitle} />
      </Box>
      <Box marginTop="40px">
        <EarningsProgressBlock data={EarningsProgress.data} />
      </Box>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <HypeAlert onClose={() => setOpenSnackbar(false)} severity="success" width="470px">
          {t('profile_settings.email_verified')}
        </HypeAlert>
      </Snackbar>
    </StyledProfileContainer>
  );
}

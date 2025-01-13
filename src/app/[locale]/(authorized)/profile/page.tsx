'use client';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Gear } from '@/icons';
import LeftSection from '@/components/Profile/LeftSection/LeftSection';
import RightSection from '@/components/Profile/RightSection/RightSection';
import ProfileStatisticData from '@/store/static/ProfileStatisticSection.json';
import { mockData } from '@/components/Profile/mockData'; //Data should be removed after API integration
import { Earnings, StyledProfileContainer } from './page.styles';

export default function ProfilePage() {
  const t = useTranslations();
  const {
    private: { name, avatarUrl, createdAt },
    statistic: { earnings, countUserReffer, countCompletedOffers },
  } = mockData;

  const profileStatisticDataWithTitle = ProfileStatisticData.map(({ key, subtitle, icon }) => {
    const value =
      key === 'earning' || key === 'last30days'
        ? `$${earnings[key as keyof Earnings]}`
        : key === 'countUserReffer' ? countUserReffer : countCompletedOffers;
    return {
      title: value.toString(),
      subtitle: subtitle,
      icon: icon,
    };
  });

  return (
    <StyledProfileContainer>
      <Box display="flex" justifyContent="space-between">
        <Typography variant="h1" fontWeight={700} lineHeight="40px">{t('my_profile')}</Typography>
        <HypeButton
          color="success"
          variant="contained"
          width="116px"
          height="44px"
          startIcon={<Gear />}
          textcolor="#91FF4D"
          backgroundcolor="#91FF4D33"
          fontweight="700"
        >
          {t('settings')}
        </HypeButton>
      </Box>
      <Box marginTop="20px" display="grid" gap="20px" gridTemplateColumns="repeat(2, 1fr)">
        <LeftSection
          name={name}
          avatarUrl={avatarUrl}
          createAt={createdAt}
          level={0}
          coinsToLevelUp={840}
          progress={50}
        />
        <RightSection
          data={profileStatisticDataWithTitle}
        />
      </Box>
    </StyledProfileContainer>
  );
}
'use client';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Gear } from '@/icons';
import LeftSection from '@/components/Profile/LeftSection/LeftSection';
import RightSection from '@/components/Profile/RightSection/RightSection';
import { StyledProfileContainer } from './page.styles';

const data = [
  { title: '$0.25', subtitle: 'Total Earnings', icon: 'Dollar' },
  { title: '1', subtitle: 'Completed offers', icon: 'Check' },
  { title: '$3.00', subtitle: 'Earnings last 30 days', icon: 'Clock' },
  { title: '1', subtitle: 'Users Referred', icon: 'UsersThree' },
];

export default function ProfilePage() {
  const t = useTranslations();
  return (
    <StyledProfileContainer>
      <Box display="flex" justifyContent="space-between">
        <Typography variant="h1" fontWeight={700} lineHeight="40px">{t('my_profile')}</Typography>
        <HypeButton
          color="success"
          variant="contained"
          width="116px" height="44px"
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
          firstName="John"
          lastName="Doe"
          avatarUrl="https://pic.rutubelist.ru/video/77/d1/77d1b07066e0fe19a8bdad89e9f87837.jpg"
          joinedDate={new Date('2021-01-01')}
          level={0}
          coinsToLevelUp={840}
          progress={50}
        />
        <RightSection data={data} />
      </Box>
    </StyledProfileContainer>
  );
}
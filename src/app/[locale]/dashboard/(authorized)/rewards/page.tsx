'use client';
import { Box } from '@mui/material';
import { useAuthStore } from '@/hooks/use-auth-store';
import RewardsTabs from '@/components/Rewards/RewardsTabs/RewardsTabs';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import {
  StyledRewardsContainer,
  StyledTabsContainer,
} from './page.styles';

export default function RewardsPage() {
  const { user } = useAuthStore();

  if (!user) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
        <HypeCircularProgress width="50px" height="50px" />
      </Box>
    );
  }
  return (
    <StyledRewardsContainer component="main">
      <StyledTabsContainer component="section">
        <RewardsTabs />
      </StyledTabsContainer>
    </StyledRewardsContainer>
  );
}
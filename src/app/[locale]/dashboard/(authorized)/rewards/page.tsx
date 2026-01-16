'use client';
import RewardsTabs from '@/components/Rewards/RewardsTabs/RewardsTabs';
import {
  StyledRewardsContainer,
  StyledTabsContainer,
} from './page.styles';

export default function RewardsPage() {
  return (
    <StyledRewardsContainer component="main">
      <StyledTabsContainer component="section">
        <RewardsTabs />
      </StyledTabsContainer>
    </StyledRewardsContainer>
  );
}
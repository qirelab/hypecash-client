'use client';
import React from 'react';
import { useRouter } from '@/i18n/routing';
import { StyledTabPanel } from '@/components/Leaderboard/LeaderboardTabs/LeaderboardTabs.styles';
import LeaderboardTabs from '@/components/Leaderboard/LeaderboardTabs/LeaderboardTabs';
import LeaderboardBlock from '@/components/Leaderboard/LeaderboardBlock/LeaderboardBlock';

export default function UiPage() {
  const router = useRouter();
  if (process.env.NEXT_PUBLIC_FEATURE_X_ENABLED !== 'true') {
    router.replace('/');
    return null;
  }
  return (
    <LeaderboardTabs
      tabs={[
        { label: '$500 daily', value: '500' },
        { label: '$5000 monthly', value: '5000' },
      ]}
    >
      <StyledTabPanel value="500">
        <LeaderboardBlock isDaily={true} />
      </StyledTabPanel>
      <StyledTabPanel value="5000">
        <LeaderboardBlock isDaily={false} />
      </StyledTabPanel>
    </LeaderboardTabs>
  );
}

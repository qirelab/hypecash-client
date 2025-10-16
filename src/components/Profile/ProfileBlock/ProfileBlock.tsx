'use client';
import React, { useEffect, useState } from 'react';
import { handleGetUserStats } from '@/api/user';
import { useSession } from '@/hooks/use-session';
import { useUtils } from '@/utils/utils';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import ProfileStatsBlock from './ProfileStatsBlock/ProfileStatsBlock';
import ProfileOverviewBlock from './ProfileOverviewBlock/ProfileOverviewBlock';
import { ProfileStatistic, StyledLoadingContainer, StyledProfileInfoContainer } from './ProfileBlock.styles';

const ProfileBlock: React.FC = () => {
  const [userStats, setUserStats] = useState<ProfileStatistic | null>(null);
  const { user } = useSession();
  const [loading, setLoading] = useState(true);
  const { calculateLevelProgress } = useUtils();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      const responseStats = await handleGetUserStats();
      if (!isMounted) return;

      const { earnings: { earning, last30days }, countUserReffer, countCompletedOffers } = responseStats.data;
      const nextLevelThreshold = Number(process.env.NEXT_PUBLIC_LEVEL_THRESHOLD);
      const { level, progress, coinsToLevelUp } = calculateLevelProgress(earning, nextLevelThreshold);

      setUserStats({
        level, progress, coinsToLevelUp, earning,
        last30days, countUserReffer, countCompletedOffers,
      });
      setLoading(false);
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, [user]);

  if (loading || !user || !userStats) {
    return (
      <StyledLoadingContainer>
        <HypeCircularProgress width="50px" height="50px" />
      </StyledLoadingContainer>
    );
  }

  return (
    <StyledProfileInfoContainer>
      <ProfileOverviewBlock
        name={user.name}
        avatarUrl={user.avatarUrl}
        createAt={user.createdAt}
        level={userStats.level}
        coinsToLevelUp={userStats.coinsToLevelUp}
        progress={userStats.progress}
      />
      <ProfileStatsBlock
        last30days={userStats.last30days}
        earning={userStats.earning}
        countCompletedOffers={userStats.countCompletedOffers}
        countUserReffer={userStats.countUserReffer}
      />
    </StyledProfileInfoContainer>
  );
};

export default ProfileBlock;
'use client';
import { useEffect, useState } from 'react';
import { handleUserAffiliatesStats } from '@/api/affiliates';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import AffiliateUserInfoBlock from './AffiliateUserInfoBlock/AffiliateUserInfoBlock';
import AffiliateStatsBlock from './AffiliateStatsBlock/AffiliateStatsBlock';
import { StyleddAffiliatesProfile, StyledLoadingBlock, UserAffiliatesStats } from './AffiliatesProfileBlock.styles';

export default function AffiliatesProfileBlock() {
  const [stats, setStats] = useState<UserAffiliatesStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const result = await handleUserAffiliatesStats();
      setStats(result.data);
    } finally {
      setLoading(false);
      setRefresh(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (refresh) {
      fetchStats();
    }
  }, [refresh]);

  if (!stats || loading)
    return (
      <StyledLoadingBlock>
        <HypeCircularProgress width="30px" height="30px" />
      </StyledLoadingBlock>
    );
  return (
    <StyleddAffiliatesProfile>
      <AffiliateUserInfoBlock setRefresh={setRefresh} commission={stats.earnings.commission} />
      <AffiliateStatsBlock
        total={stats.earnings.total}
        commission={stats.earnings.commission}
        last30days={stats.earnings.last30days}
        commissionLast30days={stats.earnings.commissionLast30days}
        countUserReffer={stats.countUserReffer} />
    </StyleddAffiliatesProfile>
  );
}

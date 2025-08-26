'use client';
import { useEffect, useState } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { handleUserAffiliatesStats } from '@/api/affiliates';
import AffiliateUserInfoBlock from './AffiliateUserInfoBlock/AffiliateUserInfoBlock';
import AffiliateStatsBlock from './AffiliateStatsBlock/AffiliateStatsBlock';
import { StyleddAffiliatesProfile, UserAffiliatesStats } from './AffiliatesProfileBlock.styles';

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
      <Box
        display="flex" width="100%"
        height="232px" justifyContent="center"
        alignItems="center">
        <CircularProgress size={30} />
      </Box>
    );
  return (
    <StyleddAffiliatesProfile>
      <AffiliateUserInfoBlock setRefresh={setRefresh} commission={stats.earnings.commission} />
      <AffiliateStatsBlock
        total={stats.earnings.total}
        last30days={stats.earnings.last30days}
        countUserReffer={stats.countUserReffer} />
    </StyleddAffiliatesProfile>
  );
}

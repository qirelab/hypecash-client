'use client';
import { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { Box, BoxProps, Typography } from '@mui/material';
import { handleAffiliatesLeaderboardData } from '@/api/affiliates';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import LeaderboardSpotsBlock from './LeaderboardSpotsBlock/LeaderboardSpotsBlock';
import LeaderboardListBlock from './LeaderboardListBlock/LeaderboardListBlock';
import { LeaderboardUser } from './LeaderboardSpotsBlock/LeaderboardSpotsBlock.styles';

const LeaderboardBlock: React.FC<BoxProps> = ({ ...props }) => {
  const t = useTranslations('');
  const [leaderboardUsers, setLeaderboardUsers] = useState<
    LeaderboardUser[] | null
  >(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await handleAffiliatesLeaderboardData();
        const sortedData = response.data.sort(
          (a, b) => a.position - b.position
        );
        setLeaderboardUsers(sortedData);
      } catch (error) {
        if (error instanceof AxiosError) {
          showSnackbar(error.response?.data?.message || error.message, 'error');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="300px"
      >
        <HypeCircularProgress width="50px" height="50px" />
      </Box>
    );
  }

  return (
    <Box display="flex" flexDirection="column" width="100%" {...props}>
      <Typography fontSize="16px" fontWeight="500" color="#A7B1F4">
        {t('these_are_our_top_affiliate_earners')}
      </Typography>
      {leaderboardUsers && leaderboardUsers.length > 0 && (
        <LeaderboardSpotsBlock marginTop="40px" topUsers={leaderboardUsers} />
      )}
      {leaderboardUsers && leaderboardUsers.length > 3 && (
        <LeaderboardListBlock
          marginTop="40px"
          users={leaderboardUsers.slice(3)}
        />
      )}
    </Box>
  );
};

export default LeaderboardBlock;

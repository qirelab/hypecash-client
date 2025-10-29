'use client';
import { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { Box, BoxProps, CircularProgress } from '@mui/material';
import { handleGetLeaderboard } from '@/api/statistic';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import LeaderboardSpotsBlock from './LeaderboardSpotsBlock/LeaderboardSpotsBlock';
import LeaderboardListBlock from './LeaderboardListBlock/LeaderboardListBlock';
import { LeaderboardUser } from './LeaderboardSpotsBlock/LeaderboardSpotsBlock.styles';

const LeaderboardBlock: React.FC<BoxProps> = ({ ...props }) => {
  const [leaderboardUsers, setLeaderboardUsers] = useState<
    LeaderboardUser[] | null
  >(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await handleGetLeaderboard();

        setLeaderboardUsers(response.data.data);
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
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box display="flex" flexDirection="column" width="100%" {...props}>
      {leaderboardUsers && leaderboardUsers.length > 0 && (
        <LeaderboardSpotsBlock
          marginTop="40px"
          topUsers={leaderboardUsers}
          type="Daily"
        />
      )}
      {leaderboardUsers && leaderboardUsers.length > 3 && (
        <LeaderboardListBlock users={leaderboardUsers} />
      )}
    </Box>
  );
};

export default LeaderboardBlock;

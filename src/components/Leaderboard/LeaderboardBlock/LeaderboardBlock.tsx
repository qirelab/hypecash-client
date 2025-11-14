'use client';
import { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { Box, BoxProps, CircularProgress } from '@mui/material';
import { handleGetLeaderboard } from '@/api/statistic';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypePagination from '@/components/Common/HypePagination/HypePagination';
import LeaderboardSpotsBlock from './LeaderboardSpotsBlock/LeaderboardSpotsBlock';
import LeaderboardListBlock from './LeaderboardListBlock/LeaderboardListBlock';
import { Leaderboard } from './LeaderboardSpotsBlock/LeaderboardSpotsBlock.styles';

const LeaderboardBlock: React.FC<BoxProps & { isDaily?: boolean }> = ({
  isDaily = false,
  ...props
}) => {
  const [leaderboardUsers, setLeaderboardUsers] = useState<Leaderboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState<{
    total: number;
    limit: number;
    offset: number;
  } | null>(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const offset = 0;
        const limit = 10;
        const response = await handleGetLeaderboard(offset, limit, isDaily);
        setLeaderboardUsers(response.data);
        setMeta(response.data.meta);
      } catch (error) {
        if (error instanceof AxiosError) {
          showSnackbar(error.response?.data?.message || error.message, 'error');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [isDaily]);

  if (loading || !leaderboardUsers) {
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

  const { data: users, userStats } = leaderboardUsers || {};

  return (
    <Box display="flex" flexDirection="column" width="100%" {...props}>
      {users && users.length > 0 && (
        <LeaderboardSpotsBlock
          marginTop="40px"
          type={isDaily ? 'Daily' : 'Monthly'}
          topUsers={users}
        />
      )}
      {leaderboardUsers && <LeaderboardListBlock
        users={users}
        isDaily={isDaily}
        userStats={userStats}
        total={meta?.total || 0}
      />}
      {meta && (
        <Box
          component="div"
          display="flex"
          justifyContent="center"
          sx={{ padding: '20px', backgroundColor: 'rgba(77, 84, 146, 0.3)' }}
        >
          <HypePagination
            count={Math.ceil(meta.total / meta.limit)}
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
};

export default LeaderboardBlock;

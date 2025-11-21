'use client';
import { useCallback, useEffect, useState } from 'react';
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
  const [page, setPage] = useState(1);
  const DEFAULT_LIMIT = 10;

  const fetchLeaderboard = useCallback(
    async (offset = 0, limit = DEFAULT_LIMIT) => {
      setLoading(true);
      try {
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
    },
    [isDaily]
  );

  const handlePageChange = (_e: unknown, newPage: number) => {
    const limit = meta?.limit ?? DEFAULT_LIMIT;
    const newOffset = (newPage - 1) * limit;
    setPage(newPage);
    fetchLeaderboard(newOffset, limit);
  };

  useEffect(() => {
    setPage(1);
    fetchLeaderboard(0, DEFAULT_LIMIT);
  }, [fetchLeaderboard]);

  const { data: users, userStats } = leaderboardUsers || {};

  return (
    <Box display="flex" flexDirection="column" width="100%" {...props}>
      <LeaderboardSpotsBlock
        marginTop="40px"
        isDaily={isDaily}
      />
      {loading && (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="300px"
        >
          <CircularProgress />
        </Box>
      )}
      {!loading && leaderboardUsers && <LeaderboardListBlock
        users={users!}
        isDaily={isDaily}
        userStats={userStats!}
        meta={meta}
      />}
      {meta && meta.total > 0 && (
        <Box
          component="div"
          display="flex"
          justifyContent="center"
          sx={{ padding: '20px', backgroundColor: 'rgba(77, 84, 146, 0.3)' }}
        >
          <HypePagination
            count={Math.ceil(meta.total / meta.limit)}
            page={page}
            onChange={handlePageChange}
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
};

export default LeaderboardBlock;

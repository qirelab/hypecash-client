'use client';
import { useEffect, useState, memo } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AxiosError } from 'axios';
import LeaderboardSpotsData from '@/store/static/Leaderboard/LeaderboardSpots.json';
import { handleGetLeaderboard } from '@/api/statistic';
import { LeaderboardUser } from '@/store/slice/statistic';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { useUtils } from '@/utils/utils';
import {
  LeaderboardSpotsBlockProps,
  StyledSpotsContainer,
  StyledHypeAvatar,
  StyledMedal,
  StyledName,
  StyledPrize,
  StyledPrizeAmount,
  LeaderboardSpot,
} from './LeaderboardSpotsBlock.styles';

const LeaderboardSpotsBlock: React.FC<LeaderboardSpotsBlockProps> = ({
  isDaily,
  ...props
}) => {
  const t = useTranslations('');
  const { parseNumberParts } = useUtils();
  const [topUsers, setTopUsers] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  const users = [];
  const tempUsers = [...topUsers];
  users[0] = tempUsers[1] || {};
  users[1] = tempUsers[0] || {};
  users[2] = tempUsers[2] || {};

  useEffect(() => {
    const fetchTopUsers = async () => {
      try {
        const offset = 0;
        const limit = 3;
        const response = await handleGetLeaderboard(offset, limit, isDaily);
        setTopUsers(response.data.data);
      } catch (error) {
        if (error instanceof AxiosError) {
          showSnackbar(error.response?.data?.message || error.message, 'error');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTopUsers();
  }, [isDaily]);

  if (loading || !topUsers) {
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
    <Box
      display="flex"
      flex={1}
      justifyContent="center"
      alignItems="end"
      {...props}
    >
      {users.map(({ user }, index) => {
        const {
          spot,
          avatarColor,
          medalUrl,
          medalSize,
          dailyPrize,
          monthlyPrize,
        } = LeaderboardSpotsData[index] as LeaderboardSpot;
        const { integer, fraction } = parseNumberParts(
          isDaily ? dailyPrize : monthlyPrize
        );

        return (
          user && (
            <StyledSpotsContainer key={user.uid} spot={spot}>
              {' '}
              <StyledHypeAvatar
                src={user.avatarUrl}
                bordercolor={avatarColor}
              />
              <StyledMedal
                src={medalUrl}
                size={medalSize}
                alt={`${spot}-medal`}
              />
              <Box
                display="flex"
                flexDirection="column"
                overflow="hidden"
                width="90%"
              >
                <StyledName color={avatarColor}>{user.name}</StyledName>
                <StyledPrizeAmount>
                  ${integer}
                  {fraction && <span>.{fraction}</span>}
                </StyledPrizeAmount>
                <StyledPrize>{t('prize')}</StyledPrize>
              </Box>
            </StyledSpotsContainer>
          )
        );
      })}
    </Box>
  );
};

export default memo(LeaderboardSpotsBlock);

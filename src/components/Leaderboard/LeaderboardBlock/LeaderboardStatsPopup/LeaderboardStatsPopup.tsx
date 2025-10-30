'use client';
import { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { Box, CircularProgress, Typography } from '@mui/material';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { handleGetLeaderboardUserData } from '@/api/statistic';
import {
  LeaderboardStatsPopupProps,
  StyledName,
} from './LeaderboardStatsPopup.styles';

const LeaderboardStatsPopup: React.FC<LeaderboardStatsPopupProps> = ({
  uid,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [leaderboardUserStats, setLeaderboardUserStats] = useState(null);
  const t = useTranslations('');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await handleGetLeaderboardUserData(uid);
        setLeaderboardUserStats(response.data);
      } catch (error) {
        if (error instanceof AxiosError) {
          showSnackbar(error.response?.data?.message || error.message, 'error');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (!leaderboardUserStats || isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="206px"
        width="720px"
      >
        <CircularProgress />
      </Box>
    );
  }

  const { user } = leaderboardUserStats;
  const { name, avatarUrl, private: isPrivate } = user;

  return (
    <Box {...props} width="720px" maxWidth="100%" padding="70px 16px 20px 16px">
      {isPrivate ? (
        <Box
          width="100%"
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
        >
          <HypeAvatar src={avatarUrl} size="80px" />
          <Box
            width="100%"
            display="flex"
            flexDirection="column"
            alignItems="center"
            gap="10px"
            marginTop="20px"
          >
            <StyledName>{name}</StyledName>
            <Typography fontWeight={700} fontSize="16px" color="#A7B1F4">
              {t('this_is_a_private')}
            </Typography>
          </Box>
        </Box>
      ) : (
        <Box
          width="100%"
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          gap="20px"
        >
          <HypeAvatar src={avatarUrl} size="76px" />
          <StyledName>{name}</StyledName>
        </Box>
      )}
    </Box>
  );
};

export default LeaderboardStatsPopup;

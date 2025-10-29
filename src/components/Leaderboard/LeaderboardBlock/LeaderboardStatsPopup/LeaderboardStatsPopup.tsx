'use client';
import { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { Box, CircularProgress, Typography } from '@mui/material';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { handleAffiliatesLeaderboardUserData } from '@/api/affiliates';
import { useUtils } from '@/utils/utils';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import statsPopupData from '@/store/static/Affiliates/leaderboardStatsPopup.json';
import {
  LeaderboardEntryResponse,
  LeaderboardStatsPopupProps,
  StyledEmail,
  StyledName,
  StyledStats,
  StyledStatsRecord,
} from './LeaderboardStatsPopup.styles';

const LeaderboardStatsPopup: React.FC<LeaderboardStatsPopupProps> = ({
  uid,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const { capitalize } = useUtils();
  const [leaderboardUserStats, setLeaderboardUserStats] =
    useState<LeaderboardEntryResponse | null>(null);
  const t = useTranslations('');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await handleAffiliatesLeaderboardUserData(uid);
        const data = response.data;
        if (data.leaderboardUser?.statistic?.totalEarned != null) {
          data.leaderboardUser.statistic.totalEarned = +(
            data.leaderboardUser.statistic.totalEarned / 1000
          ).toFixed(2);
        }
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
        width="536px"
      >
        <CircularProgress />
      </Box>
    );
  }

  const { leaderboardUser, referrerUser, isPrivate } = leaderboardUserStats;

  return (
    <Box {...props} width="536px" maxWidth="100%" padding="70px 16px 20px 16px">
      {isPrivate ? (
        <Box
          width="100%"
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
        >
          <HypeAvatar src={leaderboardUser.avatarUrl} size="80px" />
          <Box
            width="100%"
            display="flex"
            flexDirection="column"
            alignItems="center"
            gap="10px"
            marginTop="20px"
          >
            <StyledName>{leaderboardUser.name}</StyledName>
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
          {referrerUser && (
            <StyledStatsRecord>
              <StyledStats>{t(statsPopupData[0].label)}</StyledStats>
              <Box
                display="flex"
                gap="10px"
                alignItems="center"
                overflow="hidden"
              >
                <HypeAvatar src={referrerUser.avatarUrl} size="28px" />
                <StyledEmail>{referrerUser.email}</StyledEmail>
              </Box>
            </StyledStatsRecord>
          )}
          {statsPopupData.slice(1).map(({ type, label, prefix }) => (
            <StyledStatsRecord key={type}>
              <StyledStats>{capitalize(t(label))}</StyledStats>
              <StyledStats color="#A7B1F4">
                {prefix || ''}
                {leaderboardUser.statistic?.[
                  type as keyof typeof leaderboardUser.statistic
                ] ?? 0}
              </StyledStats>
            </StyledStatsRecord>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default LeaderboardStatsPopup;

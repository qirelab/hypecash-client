'use client';
import { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { Box, CircularProgress, Typography } from '@mui/material';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { handleGetLeaderboardUserData } from '@/api/statistic';
import { ChartBar, Rocket } from '@/icons';
import HypePagination from '@/components/Common/HypePagination/HypePagination';
import SvgArrowSquareOut from '@/icons/ArrowSquareOut';
import countries from '@/store/static/countries.json';
import {
  LeaderboardStatsPopupProps,
  StyledName,
  StyledStatsContainer,
  StyledTypographySubtitle,
  StyledSeparator,
  LeaderboardUserStats,
  StyledFlagContainer,
} from './LeaderboardStatsPopup.styles';

function getDaysAgo(dateInput: string | Date): number {
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return NaN;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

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

  const {
    user,
    countReferredUsers,
    totalEarnings,
    totalEarningsThirtyDaysAgo,
    userOffers,
  } = leaderboardUserStats as LeaderboardUserStats;
  const { name, avatarUrl, private: isPrivate } = user;
  const { data: userOffersData, meta } = userOffers;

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

          <Box display={'flex'} gap="10px" alignItems="center">
            <StyledFlagContainer
              countryCode={user.signUpCountryCode.toLocaleLowerCase()}
            />
            <Typography fontWeight={700}>
              {countries[user.signUpCountryCode as keyof typeof countries]}
            </Typography>
          </Box>

          <Box display={'flex'} gap="10px" alignItems="center">
            <Typography fontWeight={500} fontSize="14px" color="#A7B1F4">
              Joined {getDaysAgo(user.createdAt)} days ago
            </Typography>
          </Box>

          <Box width="100%" gap="10px">
            <Box display="flex" gap="10px">
              <ChartBar size="24px" fill="#91FF4D" />
              <Typography
                fontWeight="700"
                fontSize="20px"
                marginBottom={'10px'}
              >
                {t('statistics')}
              </Typography>
            </Box>

            <Box display="flex" width="100%" gap="20px" flexWrap={'wrap'}>
              <StyledStatsContainer>
                <Typography
                  fontWeight="700"
                  fontSize="20px"
                  textAlign={'center'}
                >
                  {userOffers.meta.total}
                </Typography>
                <StyledTypographySubtitle>
                  {t('offers_completed')}
                </StyledTypographySubtitle>
              </StyledStatsContainer>
              <StyledStatsContainer>
                <Typography
                  fontWeight="700"
                  fontSize="20px"
                  textAlign={'center'}
                >
                  {countReferredUsers}
                </Typography>
                <StyledTypographySubtitle>
                  {t('profile_statistic.users_referred')}
                </StyledTypographySubtitle>
              </StyledStatsContainer>
              <StyledStatsContainer>
                <Typography
                  fontWeight="700"
                  fontSize="20px"
                  textAlign={'center'}
                >
                  ${(totalEarnings / 1000).toFixed(2)}
                </Typography>
                <StyledTypographySubtitle>
                  {t('profile_statistic.total_earnings')}
                </StyledTypographySubtitle>
              </StyledStatsContainer>
              <StyledStatsContainer>
                <Typography
                  fontWeight="700"
                  fontSize="20px"
                  textAlign={'center'}
                >
                  ${(totalEarningsThirtyDaysAgo / 1000).toFixed(2)}
                </Typography>
                <StyledTypographySubtitle>
                  {t('profile_statistic.earnings_last_30_days')}
                </StyledTypographySubtitle>
              </StyledStatsContainer>
            </Box>
          </Box>

          <Box display="flex" gap="10px" width="100%">
            <Rocket size="24px" fill="#91FF4D" />
            <Typography fontWeight="700" fontSize="20px" marginBottom={'10px'}>
              {t('statistics')}
            </Typography>
          </Box>

          {userOffersData.length ? (
            <Box display="flex" width="100%" flexDirection="column">
              <Box
                display="flex"
                justifyContent="space-between"
                gap="10px"
                alignItems="center"
                width="100%"
                padding="10px"
                color="#A7B1F4"
              >
                <Typography fontWeight="700" fontSize="14px" minWidth={'30%'}>
                  {t('offer')}
                </Typography>
                <Typography fontWeight="700" fontSize="14px">
                  {t('time.title')}
                </Typography>
                <Typography fontWeight="700" fontSize="14px">
                  {t('reward')}
                </Typography>
              </Box>
              <StyledSeparator />
            </Box>
          ) : (
            <Typography fontWeight="700" fontSize="14px">
              {t('featured_section.not_offers_available')}
            </Typography>
          )}

          {userOffersData.map(({ offer, tasks }, index) => (
            <Box key={index} display="flex" width="100%" flexDirection="column">
              <Box
                display="flex"
                justifyContent="space-between"
                gap="10px"
                alignItems="center"
                width="100%"
                padding="10px"
              >
                <Box
                  display="flex"
                  gap="10px"
                  alignItems="center"
                  minWidth={'30%'}
                >
                  <Box
                    sx={{
                      backgroundImage: `url(${offer.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                    }}
                  />
                  <Typography fontSize={16}>{offer.name}</Typography>
                  <SvgArrowSquareOut
                    style={{ cursor: 'pointer' }}
                    fill="#91FF4D"
                    size={16}
                    onClick={() => {}}
                  />
                </Box>
                <Typography fontWeight="700" fontSize="16px">
                  0
                </Typography>
                <Typography fontWeight="700" fontSize="16px">
                  $
                  {tasks
                    .reduce((acc, task) => {
                      if (task.rewardReceived) {
                        console.log(acc + task.price / 1000);

                        return acc + task.price / 1000;
                      }
                      return acc;
                    }, 0)
                    .toFixed(2)}
                </Typography>
              </Box>
              <StyledSeparator />
            </Box>
          ))}

          {meta.total / 10 > 1 && (
            <Box display="flex" justifyContent="center" marginTop="20px">
              <HypePagination count={meta.total / 10} shape="rounded" />
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};

export default LeaderboardStatsPopup;

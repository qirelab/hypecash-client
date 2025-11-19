'use client';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { openModal } from '@/store/slice/modal';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import ClockOutline from '@/icons/ClockOutline';
import SvgArrowSquareOut from '@/icons/ArrowSquareOut';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { useUtils } from '@/utils/utils';
import LeaderboardStatsPopup from '../LeaderboardStatsPopup/LeaderboardStatsPopup';
import {
  LeaderboardListBlockProps,
  StyledListContainer,
  StyledName,
  StyledNumberContainer,
} from './LeaderboardListBlock.styles';

const pad = (n: number) => String(n).padStart(2, '0');

export const getTimeUntilMidnightUTC = (): string => {
  const now = new Date();

  const next = new Date(Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
    0, 0, 0, 0
  ));

  const diff = Math.max(0, next.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
};

export const getTimeUntilEndOfMonthUTC = (): string => {
  const now = new Date();

  const nextMonthUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1);

  const endOfMonthUTC = new Date(nextMonthUTC - 1);

  const diff = Math.max(0, endOfMonthUTC.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${pad(days)}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
};

const LeaderboardListBlock: React.FC<LeaderboardListBlockProps> = ({
  users,
  total,
  isDaily,
  userStats,
  ...props
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { user } = useAuthStore();
  const { isTablet } = useBreakpoint();
  const { capitalize } = useUtils();
  const [timeLeft, setTimeLeft] = useState<string>(() => isDaily ? getTimeUntilMidnightUTC() : getTimeUntilEndOfMonthUTC());

  const { totalEarnings, position } = userStats;

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(isDaily ? getTimeUntilMidnightUTC() : getTimeUntilEndOfMonthUTC());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <StyledListContainer {...props}>
      {isTablet && (
        <Box display="flex" justifyContent="center" mb={2}>
          <Box display="flex" gap="10px" alignItems="center">
            <ClockOutline fill="#FFFFFF" size={17} />
            <Typography fontWeight="700" fontSize="16px">
              {t('ends_in')} {timeLeft}
            </Typography>
          </Box>
        </Box>
      )}
      <Box display="flex" justifyContent="space-between" marginBottom="20px">
        <Box display="flex" gap="10px" alignItems="center">
          <HypeAvatar showborder={false} src={user?.avatarUrl} size="28px" />
          <Typography fontWeight="700" fontSize="16px" maxWidth={isTablet ? '280px' : 'unset'}>
            {isDaily && t('you_earned_today', {
              totalEarnings: (totalEarnings / 1000).toFixed(2),
              position: position === 0 ? '-' : position,
              total,
            })}
            {!isDaily && t('you_earned_monthly', {
              totalEarnings: (totalEarnings / 1000).toFixed(2),
              position: position === 0 ? '-' : position,
              total,
            })}
          </Typography>
        </Box>
        {!isTablet && (
          <Box display="flex" gap="10px" alignItems="center">
            <ClockOutline fill="#FFFFFF" size={17} />
            <Typography fontWeight="700" fontSize="16px">
              {t('ends_in')} {timeLeft}
            </Typography>
          </Box>
        )}
      </Box>

      <Box
        display="grid"
        gridTemplateColumns="1fr 120px 120px"
        alignItems="center"
        padding="10px"
      >
        <Typography
          fontWeight="700"
          fontSize="14px"
          color="#A7B1F4"
          textAlign="left"
        >
          {t('rank_user')}
        </Typography>
        <Typography
          fontWeight="700"
          fontSize="14px"
          color="#A7B1F4"
          textAlign="right"
        >
          {capitalize(t('earnings'))}
        </Typography>
        <Typography
          fontWeight="700"
          fontSize="14px"
          color="#A7B1F4"
          textAlign="right"
        >
          {t('prize')}
        </Typography>
      </Box>

      {users.map(({ user, totalEarnings, prize }, index) => (
        <Box
          key={index}
          display="grid"
          gridTemplateColumns="1fr 80px 120px"
          alignItems="center"
          padding="10px"
          borderTop="1px solid #323867"
        >
          <Box display="flex" alignItems="center" gap="10px" minWidth="0">
            <StyledNumberContainer
              color={
                index === 0
                  ? '#EFC045'
                  : index === 1
                    ? '#A7B1F4'
                    : index === 2
                      ? '#FF9123'
                      : '#91FF4D'
              }
              backgroundColor={
                index === 0
                  ? '#EFC04533'
                  : index === 1
                    ? '#A7B1F433'
                    : index === 2
                      ? '#FF912333'
                      : '#91FF4D33'
              }
            >
              {1 + index}
            </StyledNumberContainer>
            <HypeAvatar showborder={false} src={user.avatarUrl} size="28px" />
            <StyledName>{user.name}</StyledName>
            <SvgArrowSquareOut
              style={{ cursor: 'pointer' }}
              fill="#91FF4D"
              size={16}
              onClick={() =>
                dispatch(
                  openModal({
                    content: <LeaderboardStatsPopup uid={user.uid} />,
                    id: 'affiliates-leaderboard-popup',
                  })
                )
              }
            />
          </Box>

          <Typography fontWeight="700" fontSize="16px" textAlign="right">
            ${(totalEarnings / 1000).toFixed(2)}
          </Typography>
          <Typography fontWeight="700" fontSize="16px" textAlign="right">
            ${(prize / 1000).toFixed(2)}
          </Typography>

        </Box>
      ))}
    </StyledListContainer>
  );
};

export default LeaderboardListBlock;

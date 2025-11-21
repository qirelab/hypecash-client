import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { ClockOutline } from '@/icons';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { useAuthStore } from '@/hooks/use-auth-store';

const pad = (n: number) => String(n).padStart(2, '0');

const getTimeUntilMidnightUTC = (): string => {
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

const getTimeUntilEndOfMonthUTC = (): string => {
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

interface Props {
  isDaily: boolean;
  totalEarnings: number;
  position: number;
  total: number;
}

const LeaderboardTimer: React.FC<Props> = ({ isDaily, totalEarnings, position, total }) => {
  const { isTablet } = useBreakpoint();
  const t = useTranslations();
  const { user } = useAuthStore();
  const [timeLeft, setTimeLeft] = useState<string>(() => isDaily ? getTimeUntilMidnightUTC() : getTimeUntilEndOfMonthUTC());

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(isDaily ? getTimeUntilMidnightUTC() : getTimeUntilEndOfMonthUTC());
    }, 1000);
    return () => clearInterval(id);
  }, [isDaily]);

  return (
    <>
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
    </>
  );
};

export default LeaderboardTimer;


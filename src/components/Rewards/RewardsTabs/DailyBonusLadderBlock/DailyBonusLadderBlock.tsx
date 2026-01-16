import { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { handleDailyBonusLadder, handleDailyBonusLadderClaim } from '@/api/rewards';
import { handleGetUserStats } from '@/api/user';
import { useUtils } from '@/utils/utils';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import { ProfileStatistic } from '@/components/Profile/ProfileBlock/ProfileBlock.styles';
import { StyledBlockContainer, StyledBlock, DailyBonusLadder, StyledLoadingContainer } from './DailyBonusLadderBlock.styles';
import TopWins from './TopWins';
import Levels from './Levels';

const DailyBonusLadderBlock: React.FC = () => {
  const t = useTranslations();
  const [dailyBonusLadder, setDailyBonusLadder] = useState<DailyBonusLadder | null>(null);
  const [userStats, setUserStats] = useState<ProfileStatistic | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { calculateLevelProgress } = useUtils();

  useEffect(() => {
    const fetchDailyLadder = async () => {
      if (isLoading) return;
      try {
        setIsLoading(true);
        const [dailyBonusLadderResponse, statsResponse] = await Promise.all([handleDailyBonusLadder(), handleGetUserStats()]);

        const { earnings: { earning, last30days }, countUserReffer, countCompletedOffers } = statsResponse.data;
        const nextLevelThreshold = Number(process.env.NEXT_PUBLIC_LEVEL_THRESHOLD);
        const { level, progress, coinsToLevelUp } = calculateLevelProgress(earning, nextLevelThreshold);

        setUserStats({
          level, progress, coinsToLevelUp, earning,
          last30days, countUserReffer, countCompletedOffers,
        });

        setDailyBonusLadder(dailyBonusLadderResponse.data);
      } catch (error) {
        if (error instanceof AxiosError) {
          showSnackbar(error.response?.data?.message || error.message, 'error');
        }
      } finally {
        setIsLoading(false);
      };
    };

    fetchDailyLadder();
  }, []);

  const handleClaim = async ({ action, amount }: { action: 'claim' | 'double', amount: number }) => {
    if (isLoading) return;
    try {
      const { data: { rewardAmount, isDoubled } } = await handleDailyBonusLadderClaim({ action, amount });
      const dailyBonusLadderResponse = await handleDailyBonusLadder();
      setDailyBonusLadder(dailyBonusLadderResponse.data);
      if (isDoubled) {
        showSnackbar(t('congrats_you_doubled_it'), 'success');
      } else if (rewardAmount > 0 && !isDoubled) {
        showSnackbar(t('success'), 'success');
      } else {
        showSnackbar(t('zero_this_time_try_again_tomorrow'), 'success');
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      };
    };
  };

  if (isLoading || !dailyBonusLadder || !userStats) {
    return (
      <StyledLoadingContainer>
        <HypeCircularProgress width="50px" height="50px" />
      </StyledLoadingContainer>
    );
  };

  const { dailyBonusLadder: { topWins }, isAvailable, hasCashedOutToday } = dailyBonusLadder;

  return (
    <StyledBlockContainer>
      <StyledBlock>
        <Levels isAvailable={isAvailable} hasCashedOutToday={hasCashedOutToday} userStats={userStats} onSubmit={handleClaim} />
      </StyledBlock>
      <StyledBlock>
        <TopWins users={topWins} />
      </StyledBlock>
    </StyledBlockContainer>
  );
};

export default DailyBonusLadderBlock;

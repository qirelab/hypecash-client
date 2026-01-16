import { AxiosResponse } from 'axios';
import {
  ClaimSevenDaysStreak, SevenDaysStreakProgress,
} from '@/components/Rewards/RewardsTabs/SevenDayStreakBlock/SevenDayStreakBlock.styles';
import { BonusCodeApply } from '@/components/Rewards/RewardsTabs/BonusCodesBlock/BonusCodesBlock.styles';
import {
  ClaimDailyBody,
  ClaimDailyLadder,
  DailyBonusLadder,
} from '@/components/Rewards/RewardsTabs/DailyBonusLadderBlock/DailyBonusLadderBlock.styles';
import { UserReward } from '@/components/Profile/EarningsProgressSection/EarningsProgressSection.styles';
import { PaginatedResponse } from '@/configs/api-contracts';
import { protectedFetch } from './base';

export const handleProfileRewards = (offset = 0, limit = 10): Promise<AxiosResponse<PaginatedResponse<UserReward>>> => {
  return protectedFetch.get(`/rewards?offset=${offset}&limit=${limit}`);
};

export const handleUserSevenDaysStreak = (): Promise<AxiosResponse<SevenDaysStreakProgress>> => {
  return protectedFetch.get('/rewards/seven-days-streak');
};

export const handleSevenDaysStreakClaimMoney = (): Promise<AxiosResponse<ClaimSevenDaysStreak>> => {
  return protectedFetch.post('/rewards/seven-days-streak');
};

export const handleDailyBonusLadder = (): Promise<AxiosResponse<DailyBonusLadder>> => {
  return protectedFetch.get('/rewards/daily-bonus-ladder');
};

export const handleDailyBonusLadderClaim = (data: ClaimDailyBody): Promise<AxiosResponse<ClaimDailyLadder>> => {
  return protectedFetch.post('/rewards/daily-bonus-ladder/claim', data);
};

export const handleBonusCode = (code: string): Promise<AxiosResponse<BonusCodeApply>> => {
  return protectedFetch.post('/bonus-codes/apply', { code });
};

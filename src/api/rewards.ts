import { AxiosResponse } from 'axios';
import {
  ClaimSevenDaysStreak, SevenDaysStreakProgress,
} from '@/components/Rewards/RewardsTabs/SevenDayStreakBlock/SevenDayStreakBlock.styles';
import { BonusCodeApply } from '@/components/Rewards/RewardsTabs/BonusCodesBlock/BonusCodesBlock.styles';
import { protectedFetch } from './base';

export const handleUserSevenDaysStreak = (): Promise<AxiosResponse<SevenDaysStreakProgress>> => {
  return protectedFetch.get('/rewards/seven-days-streak');
};

export const handleSevenDaysStreakClaimMoney = (): Promise<AxiosResponse<ClaimSevenDaysStreak>> => {
  return protectedFetch.post('/rewards/seven-days-streak');
};

export const handleBonusCode = (code: string): Promise<AxiosResponse<BonusCodeApply>> => {
  return protectedFetch.post('/bonus-codes/apply', { code });
};

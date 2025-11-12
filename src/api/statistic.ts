import { AxiosResponse } from 'axios';
import { LeaderboardUser } from '@/store/slice/statistic';
import { basicFetch, protectedFetch } from './base';

export const handleStatistic = () => {
  return basicFetch.get(`/earnings`);
};

export const handleReview = (params: string) => {
  return basicFetch.get(`/reviews?${params}`);
};

export const handleOffersBasicFetch = (params: string) => {
  return basicFetch.get(`/offers?${params}`);
};

export const handleGetLeaderboard = (
  offset = 0,
  limit = 10,
  isDaily = false
): Promise<
  AxiosResponse<{
    meta: { total: number; offset: number; limit: number };
    data: LeaderboardUser[];
  }>
> => {
  return protectedFetch.get(
    `/earnings/leaderboard?offset=${offset}&limit=${limit}&isDaily=${isDaily}`
  );
};

export const handleGetLeaderboardUserData = (uid: string) => {
  return protectedFetch.get(`/earnings/leaderboard/${uid}`);
};

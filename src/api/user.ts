import { AxiosResponse } from 'axios';
import { User, UserStatistic } from '@/configs/api-contracts';
import { OfferShortInfo } from '@/components/MyOffersSection/MyOffersSection.style';
import { basicFetch, protectedFetch } from './base';

export const handleVerifyEmail = async (token: string | null): Promise<AxiosResponse<{ message: string }>> => {
  return protectedFetch.post('/users/send-verification', { token });
};

export const handleResetPassword = (email: string, locale?: string) => {
  return protectedFetch.post('/users/reset-password', { email, locale });
};

export const handleUserUpdate = async (uid: string, data: Partial<User>): Promise<AxiosResponse<User | string>> => {
  return protectedFetch.patch(`/users/${uid}`, data);
};

export const handleUserDelete = (uid: string) => {
  return protectedFetch.delete(`/users/${uid}`);
};

export const handleIntervalCheck = () => {
  return basicFetch.get(`/auth/sign-up`);
};

export const handleGetUserOffers = (offset = 0, limit = 10): Promise<AxiosResponse<{
  meta: { total: number; offset: number; limit: number };
  data: OfferShortInfo[];
}>> => {
  return protectedFetch.get(`/users/offers?offset=${offset}&limit=${limit}`);
};

export const handleGetUserCashouts = () => {
  return protectedFetch.get('/users/cashouts');
};

export const handleGetUserEarnings = (params: string) => {
  return protectedFetch.get(`/users/earnings?${params}`);
};

export const handleGetUserStats = (): Promise<AxiosResponse<UserStatistic>> => {
  return protectedFetch.get(`/users/stats`);
};
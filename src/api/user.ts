import { AxiosResponse } from 'axios';
import { User } from '@/configs/api-contracts';
import { basicFetch, protectedFetch } from './base';

export const handleVerifyEmail = async (token: string | null): Promise<AxiosResponse<{ message: string }>> => {
  return protectedFetch.post('/users/send-verification', { token });
};

export const handleResetPassword = (email: string) => {
  return protectedFetch.post('/users/reset-password', { email });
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
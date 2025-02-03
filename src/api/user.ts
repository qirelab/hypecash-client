import { User } from '@/configs/api-contracts';
import { protectedFetch } from './base';

export const handleVerifyEmail = () => {
  return protectedFetch.get('/users/send-verification');
};

export const handleResetPassword = async (email: string) => {
  return protectedFetch.post('/users/reset-password', { email });
};

export const handleUserUpdate = (uid: string, data: Partial<User>) => {
  return protectedFetch.patch(`/users/${uid}`, data);
};

export const handleUserDelete = (uid: string) => {
  return protectedFetch.delete(`/users/${uid}`);
};

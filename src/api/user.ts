import { protectedFetch } from './base';

export const handleVerifyEmail = () => {
  return protectedFetch.get(`/users/send-verification`);
};
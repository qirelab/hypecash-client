import { protectedFetch } from './base';

export const handleVerifyEmail = () => {
  return protectedFetch.get('/users/send-verification');
};
export const handleUserDelete = (uid: string) => {
  return protectedFetch.delete(`/users/${uid}`);
};

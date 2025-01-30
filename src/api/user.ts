import { protectedFetch } from './base';

export const handleUserDelete = (uid: string) => {
  return protectedFetch.delete(`/users/${uid}`);
};

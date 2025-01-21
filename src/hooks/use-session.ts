'use client';
import { api } from '@/configs/api';
import { AuthStore, useAuthStore } from './use-auth-store';
import { UserSettings } from '@/configs/api-contracts';


interface UseSessionReturn {
  user: AuthStore['user'];
  status: AuthStore['status'];
  refresh: () => void;
  signOut: () => Promise<void>;
}

export function useSession(): UseSessionReturn {
  const authStore = useAuthStore();
  const userSettings: UserSettings = {
    referrer: '',
    showUSD: false,
    liveStats: false,
    promoOffers: false,
  };

  const signOutMutation = api.logout.useMutation({
    onSuccess() {
      authStore.clear();
    },
  });

  const meQuery = api.me.useQuery(['me'], undefined, {
    enabled: authStore.user === null,
    refetchOnWindowFocus: false,
    retry(failureCount, error) {
      return error.status !== 403 && failureCount < 3;
    },
    onError(error) {
      authStore.set({
        status: 'unauthenticated',
      });
      if (error.status === 403) {
        authStore.clear();
      }
    },
    onSuccess(res) {
      authStore.set({
        status: 'authenticated',
        user: res.body,
      });
      const savedSettings = localStorage.getItem('userSettings');
      if (!savedSettings) {
        localStorage.setItem('userSettings', JSON.stringify(userSettings));
      }
    },
  });

  return {
    user: authStore.user,
    status: authStore.status,
    refresh: () => meQuery.refetch(),
    async signOut() {
      await signOutMutation.mutateAsync({
        body: null,
      });
    },
  };
}
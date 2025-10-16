'use client';
import { api } from '@/configs/api';
import { useRouter } from '@/i18n/routing';
import LocalStorage from '@/store/storage/storage';
import { AuthStore, useAuthStore } from './use-auth-store';

interface UseSessionReturn {
  user: AuthStore['user'];
  status: AuthStore['status'];
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
}

export function useSession(): UseSessionReturn {
  const authStore = useAuthStore();
  const router = useRouter();

  const signOutMutation = api.logout.useMutation({
    onSuccess() {
      if (window?.ReactNativeWebView?.postMessage) {
        window.ReactNativeWebView.postMessage('logout');
      }
      authStore.clear();
      router.push('/');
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
    onSuccess({ body: { user } }) {
      if (user) {
        authStore.set({
          status: 'authenticated',
          user,
        });
        LocalStorage.init(user.uid);
      } else {
        authStore.set({
          status: 'unauthenticated',
        });
      }
    },
  });

  return {
    user: authStore.user,
    status: authStore.status,
    refresh: async () => {
      await meQuery.refetch();
    },
    async signOut() {
      await signOutMutation.mutateAsync({
        body: null,
      });
    },
  };
}
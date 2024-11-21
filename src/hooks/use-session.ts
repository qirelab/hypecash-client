"use client"
import { AuthStore, useAuthStore } from './use-auth-store'
import { api } from '@/configs/api'
import { useRouter } from 'next/navigation';

type UseSessionReturn = {
    user: AuthStore["user"];
    status: AuthStore["status"];
    refresh: () => void;
    signOut: () => Promise<void>;
};

export function useSession(): UseSessionReturn {
    const authStore = useAuthStore();
    const router = useRouter();

    const signOutMutation = api.logout.useMutation({
        onSuccess() {
            authStore.clear();
            router.push("/");
        },
    });

    const meQuery = api.me.useQuery(["me"], undefined, {
        enabled: authStore.user === null,
        refetchOnWindowFocus: false,
        retry(failureCount, error) {
            return error.status !== 403 && failureCount < 3;
        },
        onError(error) {
            if (error.status === 403) {
                authStore.clear();
                router.push("/");
            }
        },
        onSuccess(res) {
            authStore.set({
                status: "authenticated",
                user: res.body,
            });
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
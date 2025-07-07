'use client';
import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import { showSnackbar } from '../../HypeSnackbarProvider';

export default function SteamAuth() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const referral = searchParams.get('r');
  const t = useTranslations();
  const { handleSignInWithSteam } = useAuthLogic();
  const hasRun = useRef(false);

  useEffect(() => {
    const handleToken = async () => {
      if (!token || hasRun.current) return;
      hasRun.current = true;
      try {
        await handleSignInWithSteam(token, referral);
      } catch {
        showSnackbar(t('authentication_failed'), 'error');
      }
    };

    handleToken();
  }, [token]);

  return null;
}

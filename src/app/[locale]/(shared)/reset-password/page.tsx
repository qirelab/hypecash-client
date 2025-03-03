'use client';
import ChangePasswordPopup from '@/components/ChangePasswordPopup/ChangePasswordPopup';
import { openModal } from '@/store/slice/modal';
import { Box, CircularProgress } from '@mui/material';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { applyActionCode, checkActionCode } from 'firebase/auth';
import { auth } from '@/configs/firebase-config';
import { useRouter } from '@/i18n/routing';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import { useAuthStore } from '@/hooks/use-auth-store';
import { useSession } from '@/hooks/use-session';

export default function ResetPasswordPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode');
  const oobCode = searchParams.get('oobCode');
  const { set, user } = useAuthStore();
  const { refresh } = useSession();
  useEffect(() => {
    if (mode === 'verifyEmail' && oobCode) {
      verifyEmail(oobCode);
    } else {
      dispatch(openModal({ content: <ChangePasswordPopup />, id: 'change-password', isClosable: false }));
    }
  }, [mode, oobCode]);

  const verifyEmail = async (oobCode: string) => {
    try {
      await applyActionCode(auth, oobCode.toString());
      await refresh();
      router.push('/profile?emailverified=true');
    } catch {
      // router.push('/');
    }
  };

  return (
    <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
      <CircularProgress />
    </Box>
  );
}
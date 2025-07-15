'use client';
import { Box, CircularProgress } from '@mui/material';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { applyActionCode } from 'firebase/auth';
import { auth } from '@/configs/firebase-config';
import { useRouter } from '@/i18n/routing';
import { useSession } from '@/hooks/use-session';
import ChangePasswordPopup from '@/components/ChangePasswordPopup/ChangePasswordPopup';
import { openModal } from '@/store/slice/modal';

export default function ResetPasswordPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode');
  const oobCode = searchParams.get('oobCode');
  const { refresh } = useSession();
  useEffect(() => {
    if (mode === 'verifyEmail' && oobCode) {
      verifyEmail(oobCode);
    } else {
      dispatch(openModal({
        content: <ChangePasswordPopup />,
        id: 'change-password',
        onClose: () => router.push('/'),
        fullScreenOnMobile: true,
      }));
    }
  }, [mode, oobCode]);

  const verifyEmail = async (oobCode: string) => {
    try {
      await applyActionCode(auth, oobCode.toString());
      await refresh();
      router.push('dashboard/profile?emailverified=true');
    } catch {
      router.push('/');
    }
  };

  return (
    <Box display="flex" alignItems="center" justifyContent="center" height="50vh">
      <CircularProgress />
    </Box>
  );
}
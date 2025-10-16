'use client';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { openModal } from '@/store/slice/modal';
import SignInPopup from '@/components/SignInPopup/SignInPopup';
import { useUtils } from '@/utils/utils';

export default function OpenSignInPopup() {
  const { getParamsFromURL } = useUtils();
  const { device } = getParamsFromURL('device');
  const dispatch = useDispatch();

  useEffect(() => {
    if (device && device === 'AndroidApp') {
      dispatch(openModal({
        content: <SignInPopup disableClose={true} />, id: 'signin-popup',
        fullScreenOnMobile: true, disableClose: true,
      }));
    }
  }, [device]);

  return null;
}
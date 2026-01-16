'use client';
import { useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { openModal } from '@/store/slice/modal';
import SignInPopup from '@/components/SignInPopup/SignInPopup';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';

const getPopupByName = (name: string) => {
  switch (name) {
    case 'signin-popup':
      return <SignInPopup />;
    case 'signup-popup':
      return <SignUpPopup />;
    default:
      return null;
  }
};

export default function OpenPopup() {
  const searchParams = useSearchParams();
  const popupName = searchParams.get('openPopup');
  const hasRun = useRef(false);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if (!popupName || hasRun.current) return;

    hasRun.current = true;
    const content = getPopupByName(popupName);
    if (content) {
      dispatch(openModal({ content, id: popupName, fullScreenOnMobile: true }));
    }

    const newParams = new URLSearchParams(searchParams.toString());
    newParams.delete('openPopup');
    const query = newParams.toString();
    const newUrl = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname;
    router.replace(newUrl, { scroll: false });

    hasRun.current = false;
  }, [popupName]);

  return null;
}

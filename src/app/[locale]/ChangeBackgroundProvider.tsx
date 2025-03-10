'use client';
import { useDispatch } from 'react-redux';
import { setBackgroundState } from '@/store/slice/background';

export function ChangeBackgroundProvider({ children, background }: { children: React.ReactNode, background: string }) {
  const dispatch = useDispatch();
  dispatch(setBackgroundState(background));
  return (
    <>{children}</>
  );
}
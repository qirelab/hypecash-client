'use client';
import { useDispatch } from 'react-redux';
import { RocketLaunch } from '@/icons';
import { openModal } from '@/store/slice/modal';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';

export const SignUpButton: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useDispatch();
  return (
    <HypeButton
      variant="contained"
      color="success"
      height="70px"
      width="600px"
      texttransform="uppercase"
      startIcon={<RocketLaunch size="20px" />}
      onClick={() => dispatch(openModal({
        content: <SignUpPopup />,
        id: 'signup-popup',
        withoutBackButton: true,
        fullScreenOnMobile: true,
      }))}
    >
      {children}
    </HypeButton>
  );
};

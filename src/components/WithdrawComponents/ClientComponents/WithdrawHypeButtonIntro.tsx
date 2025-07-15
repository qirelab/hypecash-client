'use client';

import { useDispatch } from 'react-redux';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';
import { openModal } from '@/store/slice/modal';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';

const WithdrawHypeButtonIntro: React.FC<HypeButtonProps> = ({ children, ...props }) => {
  const dispatch = useDispatch();
  return (
    <HypeButton {...props}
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

export default WithdrawHypeButtonIntro;
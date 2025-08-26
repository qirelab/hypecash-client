'use client';

import { styled } from '@mui/material';
import { useDispatch } from 'react-redux';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';
import { openModal } from '@/store/slice/modal';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';

const StyledHypeButton = styled(HypeButton)(() => ({
  '@media (width <= 1024px)': {
    paddingBlock: '13px',
    maxWidth: '343px',
    width: '100%',
    height: '48px',
  },
}));

const WithdrawHypeButtonIntro: React.FC<HypeButtonProps> = ({ children, ...props }) => {
  const dispatch = useDispatch();
  return (
    <StyledHypeButton {...props}
      onClick={() => dispatch(openModal({
        content: <SignUpPopup />,
        id: 'signup-popup',
        withoutBackButton: true,
        fullScreenOnMobile: true,
      }))}
    >
      {children}
    </StyledHypeButton>
  );
};

export default WithdrawHypeButtonIntro;
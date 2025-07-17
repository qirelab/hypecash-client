'use client';
import { useDispatch } from 'react-redux';
import { styled } from '@mui/material';
import { Signature } from '@/icons';
import { openModal } from '@/store/slice/modal';
import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';

export const StyledSignUpButton = styled(HypeButton)<HypeButtonProps>(() => ({
  height: '70px',
  width: '100%',
  maxWidth: '600px',
  '@media (width <= 1024px)': {
    height: '48px',
  },
}));

export const SignUpButton: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useDispatch();
  return (
    <StyledSignUpButton
      variant="contained"
      color="success"
      texttransform="uppercase"
      startIcon={<Signature size="20px" />}
      onClick={() => dispatch(openModal({
        content: <SignUpPopup />,
        id: 'signup-popup',
        withoutBackButton: true,
        fullScreenOnMobile: true,
      }))}
    >
      {children}
    </StyledSignUpButton>
  );
};

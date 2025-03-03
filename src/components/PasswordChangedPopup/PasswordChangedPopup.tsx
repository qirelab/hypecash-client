'use client';

import { Box, BoxProps, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { CheckFat } from '@/icons';
import { closeModal, openModal } from '@/store/slice/modal';
import HypeButton from '../Common/HypeButton/HypeButton';
import SignInPopup from '../SignInPopup/SignInPopup';
import HypeBorderIcon from '../Common/HypeBorderIcon/HypeBorderIcon';

const PasswordChangedPopup: React.FC<BoxProps> = () => {
  const tPassword = useTranslations('password_changed');
  const tAuth = useTranslations('auth_block');
  const dispatch = useDispatch();

  const handleSignIn = async () => {
    dispatch(closeModal('password-changed'));
    dispatch(openModal({ content: <SignInPopup />, id: 'signin-popup' }));
  };

  return (
    <Box
      width="480px"
      height="240px"
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
      gap="15px"
      padding="0 40px"
    >
      <Box display="flex" alignItems="center" justifyContent="center">
        <HypeBorderIcon icon={<CheckFat fill="#91FF4D" />} />
      </Box>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        gap="5px"
      >
        <Typography
          component="h1"
          textTransform="uppercase"
          fontWeight={900}
          fontSize={24}>
          {tPassword('password_changed')}
        </Typography>
        <Typography
          textAlign="center"
          fontWeight={500}
          fontSize={16}
          color="#A7B1F4">
          {tPassword('you_successfully_changed_your_password')}
        </Typography>
      </Box>
      <HypeButton
        width="460px"
        color="success"
        variant="contained"
        height="48px"
        fontSize="14px"
        texttransform="uppercase"
        onClick={handleSignIn}
      >
        {tAuth('sign_in')}
      </HypeButton>
    </Box>
  );
};

export default PasswordChangedPopup;

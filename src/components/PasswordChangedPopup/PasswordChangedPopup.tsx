'use client';

import { Box, BoxProps, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { useRouter } from '@/i18n/routing';
import { CheckFat } from '@/icons';
import { closeAllModals } from '@/store/slice/modal';
import HypeButton from '../Common/HypeButton/HypeButton';
import HypeBorderIcon from '../Common/HypeBorderIcon/HypeBorderIcon';
import { StyledTypographyPopupTitle } from './PasswordChangedPopup.styles';

const PasswordChangedPopup: React.FC<BoxProps> = () => {
  const router = useRouter();
  const tPassword = useTranslations('password_changed');
  const tAuth = useTranslations('auth_block');
  const dispatch = useDispatch();

  const handleSignIn = async () => {
    router.push('/?openPopup=signin-popup');
    dispatch(closeAllModals());
  };

  return (
    <Box
      width="480px"
      maxWidth="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
      gap="15px"
      padding="20px 10px"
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
        <StyledTypographyPopupTitle>
          {tPassword('password_changed')}
        </StyledTypographyPopupTitle>
        <Typography
          textAlign="center"
          fontWeight={500}
          fontSize={16}
          color="#A7B1F4">
          {tPassword('you_successfully_changed_your_password')}
        </Typography>
      </Box>
      <HypeButton
        width="100%"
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

import React, { useEffect, useState } from 'react';
import { Box, Snackbar, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Lock, Message } from '@/icons';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import { StyledIconContainer } from './ForgetPasswordPopup.styles';

const ForgetPasswordPopup: React.FC = () => {
  const t = useTranslations();
  const {
    error, errorEmail,
    handleEmailChange, handleResetPassword,
  } = useAuthLogic();
  const [openSnackbar, setOpenSnackbar] = useState(!!error);

  useEffect(() => {
    if (error) {
      setOpenSnackbar(true);
    }
  }, [error]);

  const handleSignUp = async () => {
    await handleResetPassword();
    // TODO: Open Email instructions sent popup
  };

  return (
    <Box width="480px" display="flex" padding="20px 10px" gap="20px" flexDirection="column">
      <Box display="flex" justifyContent="center">
        <StyledIconContainer>
          <Lock fill="#91FF4D" size="32px" />
        </StyledIconContainer>
      </Box>
      <Box display="flex" flexDirection="column" gap="10px">
        <Typography variant="h5" fontWeight={900} textTransform="uppercase" textAlign="center">
          {t('auth_block.forgot_your_password')}
        </Typography>
        <Typography fontWeight={500} color="primary.light" textAlign="center">{t('auth_block.enter_your_email')}</Typography>
      </Box>
      <Box display="flex" flexDirection="column" gap="5px">
        <Typography variant="subtitle2" fontWeight={700}>{t('auth_block.email')}</Typography>
        <HypeInput
          placeholder={t('auth_block.email_placeholder')}
          inputType="text"
          lefticon={<Message size="24px" />}
          error={!!error || errorEmail.invalid}
          backgroundcolor="#1C2147"
          onChange={handleEmailChange}
        />
        {errorEmail.invalid && (
          <Typography color="error" variant="body2" textAlign="left">
            {errorEmail.message}
          </Typography>
        )}
      </Box>
      <HypeButton
        variant="contained"
        texttransform="uppercase"
        color="success"
        height="48px"
        onClick={handleSignUp}
      >
        {t('auth_block.send_instructions')}
      </HypeButton>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        onClose={() => setOpenSnackbar(false)}
      >
        <HypeAlert severity="error" width="470px" onClose={() => setOpenSnackbar(false)}>
          {error}
        </HypeAlert>
      </Snackbar>
    </Box>
  );
};

export default ForgetPasswordPopup;

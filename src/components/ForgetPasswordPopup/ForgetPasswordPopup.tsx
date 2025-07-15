'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Lock, Message } from '@/icons';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { closeModal, openModal } from '@/store/slice/modal';
import EmailInstructionsPopup from '@/components/EmailInstructionsPopup/EmailInstructionsPopup';
import { StyledButton, StyledButtonContainer, StyledIconContainer, StyledTypography } from './ForgetPasswordPopup.styles';

const ForgetPasswordPopup: React.FC = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const {
    error, errorEmail, email, loading,
    handleEmailChange, handleResetPassword,
  } = useAuthLogic();

  const handleSend = async () => {
    await handleResetPassword();
    dispatch(openModal(
      { content: <EmailInstructionsPopup email={email} />, id: 'email-instructions', fullScreenOnMobile: true }));
  };

  const handleCancel = () => {
    dispatch(closeModal('forget-password-popup'));
  };

  const handleCancel = () => {
    dispatch(closeModal('forget-password-popup'));
  };

  const handleCancel = () => {
    dispatch(closeModal('forget-password-popup'));
  };

  return (
    <Box
      width="480px"
      maxWidth="100%"
      display="flex"
      padding="20px 16px"
      gap="20px"
      flexDirection="column"
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          handleSend();
        }
      }}
    >
      <Box display="flex" justifyContent="center">
        <StyledIconContainer>
          <Lock fill="#91FF4D" size="32px" />
        </StyledIconContainer>
      </Box>
      <Box display="flex" flexDirection="column" gap="10px">
        <StyledTypography variant="h5" fontWeight={900} textTransform="uppercase" textAlign="center">
          {t('auth_block.forgot_your_password')}
        </StyledTypography>
        <Typography fontWeight={500} color="primary.light" textAlign="center">{t('auth_block.enter_your_email')}</Typography>
      </Box>
      <Box display="flex" flexDirection="column" gap="5px">
        <Typography variant="subtitle2" fontWeight={700}>{t('auth_block.email')}</Typography>
        <HypeInput
          placeholder={t('auth_block.email_placeholder')}
          inputType="text"
          lefticon={<Message size="24px" />}
          error={!!error || errorEmail.invalid}
          disabled={loading}
          backgroundcolor="#1C2147"
          onChange={(e) => handleEmailChange(e, 'reset')}
        />
        {errorEmail.invalid && (
          <Typography color="error" variant="body2" textAlign="left">
            {errorEmail.message}
          </Typography>
        )}
      </Box>
      <StyledButton
        variant="contained"
        texttransform="uppercase"
        color="success"
        height="48px"
        fontSize="14px"
        isLoading={loading}
        onClick={handleSend}
      >
        {t('auth_block.send_instructions')}
      </StyledButton>
      <StyledButtonContainer>
        <HypeButton
          variant="contained"
          texttransform="uppercase"
          backgroundcolor="#3E4479"
          height="48px"
          fontSize="14px"
          isLoading={loading}
          onClick={handleCancel}
          width="50%"
        >
          {t('cancel')}
        </HypeButton>
        <HypeButton
          variant="contained"
          texttransform="uppercase"
          color="success"
          height="48px"
          fontSize="14px"
          isLoading={loading}
          onClick={handleSend}
          width="50%"
        >
          {t('send')}
        </HypeButton>
      </StyledButtonContainer>
    </Box>
  );
};

export default ForgetPasswordPopup;

'use client';

import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { confirmPasswordReset, verifyPasswordResetCode } from 'firebase/auth';
import { Lock } from '@/icons';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import { auth } from '@/configs/firebase-config';
import { closeModal, openModal } from '@/store/slice/modal';
import HypeBorderIcon from '@/components/Common/HypeBorderIcon/HypeBorderIcon';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { StyledAuthAnimatedBox, StyledAuthList } from '@/components/Auth/AuthBlock.styles';
import ValidationItem from '@/components/Common/HypeValidationItem/HypeValidationItem';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { useRouter } from '@/i18n/routing';
import PasswordChangedPopup from '@/components/PasswordChangedPopup/PasswordChangedPopup';
import { StyledBoxInputPopup, StyledButtonPopup, StyledTypographyPopupTitle } from './ChangePasswordPopup.styles';

const ChangePasswordPopup: React.FC = () => {
  const tChangePassword = useTranslations('change_password');
  const router = useRouter();
  const t = useTranslations('');
  const dispatch = useDispatch();
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState(false);
  const [errorConfirmPassword, setErrorConfirmPassword] = useState({ invalid: false, message: '' });
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const oobCode = searchParams.get('oobCode');
  const {
    errorPassword, password,
    passwordValidation, showPasswordValidation,
    getState, handlePasswordChange, setErrorPassword,
    hasAnyInvalidPassword, setSecondAttempt, secondAttempt,
  } = useAuthLogic();

  const validateConfirmPassword = (password: string, confirmPassword: string, secondAttempt: boolean) => {
    if (password !== confirmPassword && secondAttempt) {
      setConfirmPasswordError(true);
      setErrorConfirmPassword({
        invalid: true,
        message: tChangePassword('password_dont_match'),
      });
    } else {
      setConfirmPasswordError(false);
      setErrorConfirmPassword({ invalid: false, message: '' });
    }
  };

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newConfirmPassword = e.target.value.trim();
    setConfirmPassword(newConfirmPassword);
    validateConfirmPassword(password, newConfirmPassword, secondAttempt);
  };

  const onPasswordInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value.trim();
    validateConfirmPassword(newPassword, confirmPassword, secondAttempt);
    handlePasswordChange(e, 'change-password');
  };

  const handleClose = async () => {
    router.push('/');
    dispatch(closeModal('change-password'));
  };

  const handleChangePassword = async () => {
    setLoading(true);
    let flag = false;

    if (hasAnyInvalidPassword(passwordValidation)) {
      setErrorPassword(true);
      flag = true;
    }

    if (password !== confirmPassword || confirmPassword === '' || password === '') {
      if (password !== '' && confirmPassword !== '') {
        setErrorConfirmPassword({
          invalid: true,
          message: tChangePassword('password_dont_match'),
        });
      }
      if (confirmPassword === '') {
        setErrorConfirmPassword({
          invalid: true,
          message: tChangePassword('password_is_required'),
        });
      }
      setConfirmPasswordError(true);
      flag = true;
    }

    if (flag) {
      setSecondAttempt(true);
      setLoading(false);
      return;
    }
    if (!oobCode) {
      showSnackbar(tChangePassword('reset_url_expired'), 'error');
      setLoading(false);
      return;
    }
    try {
      await verifyPasswordResetCode(auth, oobCode);
      await confirmPasswordReset(auth, oobCode, password);
      dispatch(openModal({ content: <PasswordChangedPopup />, id: 'password-changed', fullScreenOnMobile: true }));
    } catch {
      showSnackbar(tChangePassword('invalid_code'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      width="480px"
      maxWidth="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
      gap="20px"
      padding="20px 10px"
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          handleChangePassword();
        }
      }}
    >
      <Box display="flex" alignItems="center" justifyContent="center">
        <HypeBorderIcon icon={<Lock fill="#91FF4D" />} />
      </Box>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        gap="5px"
      >
        <StyledTypographyPopupTitle>
          {tChangePassword('change_password')}
        </StyledTypographyPopupTitle>
        <Typography
          textAlign="center"
          fontWeight={500}
          fontSize={16}
          color="#A7B1F4"
        >
          {tChangePassword('please_enter_your_new_password')}
        </Typography>
      </Box>
      <Box
        width="100%"
        display="flex"
        flexDirection="column"
        gap="20px"
      >
        <StyledBoxInputPopup>
          <Typography variant="subtitle2" fontWeight={700}>{t('auth_block.password')}</Typography>
          <HypeInput
            placeholder={t('auth_block.password_placeholder')}
            inputType="password"
            lefticon={<Lock size="24px" />}
            backgroundcolor="#1C2147"
            onChange={onPasswordInputChange}
            error={errorPassword}
          />
          <StyledAuthAnimatedBox
            maxHeight={showPasswordValidation ? '400px' : '0px'}
            padding="0 20px"
            display="flex"
            flexDirection="column"
            gap="20px"
          >
            <StyledAuthList
              maxheight={showPasswordValidation ? '200px' : '0px'}
              opacity={showPasswordValidation ? 1 : 0}
            >
              {Object.values(passwordValidation).map((value, index) => (
                <ValidationItem
                  key={index}
                  state={getState(value.valid)}
                  rule={value.rule}
                />
              ))}
            </StyledAuthList>
          </StyledAuthAnimatedBox>
        </StyledBoxInputPopup>
        <StyledBoxInputPopup>
          <Typography variant="subtitle2" fontWeight={700}>{tChangePassword('confirm_new_password')}</Typography>
          <HypeInput
            placeholder={t('auth_block.password_placeholder')}
            inputType="password"
            lefticon={<Lock size="24px" />}
            backgroundcolor="#1C2147"
            error={confirmPasswordError}
            onChange={handleConfirmPasswordChange}
          />
          {errorConfirmPassword.invalid && (
            <Typography color="error" variant="body2" textAlign="left">
              {errorConfirmPassword.message}
            </Typography>
          )}
        </StyledBoxInputPopup>
      </Box>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        width="100%"
        gap="10px"
      >
        <StyledButtonPopup
          color="secondary"
          variant="contained"
          onClick={handleClose}
        >
          {t('cancel')}
        </StyledButtonPopup>
        <StyledButtonPopup
          color="success"
          variant="contained"
          isLoading={loading}
          onClick={handleChangePassword}
        >
          {tChangePassword('change_password')}
        </StyledButtonPopup>
      </Box>
    </Box>
  );
};

export default ChangePasswordPopup;
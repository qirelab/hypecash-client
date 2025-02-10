'use client';

import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Lock } from '@/icons';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import { closeModal } from '@/store/slice/modal';
import HypeBorderIcon from '@/components/Common/HypeBorderIcon/HypeBorderIcon';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { StyledAuthAnimatedBox, StyledAuthList } from '@/components/Auth/AuthBlock.styles';
import ValidationItem from '@/components/Common/HypeValidationItem/HypeValidationItem';
import { StyledBoxInputPopup, StyledButtonPopup } from './ChangePasswordPopup.styles';

const ChangePasswordPopup: React.FC = () => {
  const tChangePassword = useTranslations('change_password');
  const t = useTranslations('');
  const dispatch = useDispatch();
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState(false);
  const [errorConfirmPassword, setErrorConfirmPassword] = useState({ invalid: false, message: '' });

  const {
    errorPassword, password,
    passwordValidation, showPasswordValidation,
    getState, handlePasswordChange, setErrorPassword,
    hasAnyInvalidPassword, setShowPasswordValidation,
    setSecondAttempt,
  } = useAuthLogic();

  const handleConfirmPasswordChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setConfirmPasswordError(false);
      setErrorConfirmPassword({ invalid: false, message: '' });
      setConfirmPassword(e.target.value);
    },
    [setConfirmPasswordError, setErrorConfirmPassword, setConfirmPassword]
  );

  const handleClose = async () => {
    dispatch(closeModal('change-password'));
  };

  const handleChangePassword = () => {
    let flag = false;

    if (hasAnyInvalidPassword(passwordValidation)) {
      setErrorPassword(true);
      flag = true;
    }

    if (password !== confirmPassword || confirmPassword === '' || confirmPassword === '') {
      if (password !== '' && confirmPassword !== '') {
        setErrorConfirmPassword({
          invalid: true,
          message: tChangePassword('password_dont_match'),
        });
      }
      if(confirmPassword === '') {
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
      setShowPasswordValidation(true);
      return;
    }

    //TODO: Add further steps to change password.
  };

  return (
    <Box
      width="480px"
      minHeight="429px"
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
      gap="20px"
      padding="20px 10px"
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
        <Typography
          component="h1"
          textTransform="uppercase"
          fontWeight={900}
          fontSize={24}
        >
          {tChangePassword('change_password')}
        </Typography>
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
            onChange={handlePasswordChange}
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
          onClick={handleChangePassword}
        >
          {tChangePassword('change_password')}
        </StyledButtonPopup>
      </Box>
    </Box>
  );
};

export default ChangePasswordPopup;
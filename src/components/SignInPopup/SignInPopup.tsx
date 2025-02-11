import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Snackbar, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Facebook, Google, Lock, Message, RocketLaunch, Steam } from '@/icons';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import { closeModal, openModal } from '@/store/slice/modal';
import staticData from '@/store/static/static.json';
import SignUpPopup from '../SignUpPopup/SignUpPopup';
import ForgetPasswordPopup from '../ForgetPasswordPopup/ForgetPasswordPopup';
import { StyledImageContainer, StyledMoneyContainer, StyledOAuthButton } from './SignInPopup.styles';

const SignInPopup: React.FC = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { yesterdayCashouts } = staticData;
  const {
    error, errorEmail,
    handleEmailChange, handlePasswordChange,
    handleSignInWithGoogle, handleSignInWithFacebook,
    handleSignInWithSteam, handleSignIn,
  } = useAuthLogic();
  const [isLoading, setIsLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(!!error);

  useEffect(() => {
    if (error) {
      setOpenSnackbar(true);
    }
  }, [error]);

  const handleSign = async () => {
    setIsLoading(true);
    handleSignIn().then(() => {
      dispatch(closeModal('signin-popup'));
    }).catch(() => {
      setIsLoading(false);
    });
  };

  const handleSignUp = async () => {
    dispatch(closeModal('signin-popup'));
    dispatch(openModal({ content: <SignUpPopup />, id: 'signup-popup' }));
  };

  return (
    <Box width="965px" display="flex">
      <Box width="50%" display="flex" flexDirection="column" gap="20px" padding="20px 10px">
        <HeaderTitle variant="h5" fontWeight={900} textTransform="uppercase">
          {t('auth_block.sign')}{' '}
          <span>{t('auth_block.in')}</span>
        </HeaderTitle>
        <Box display="flex" flexDirection="column" gap="10px">
          <StyledOAuthButton
            backgroundcolor="white"
            fontcolor="#070C16"
            variant="contained"
            startIcon={<Google size="28px" />}
            onClick={() => handleSignInWithGoogle()}
          >
            {t('auth_block.sign_in_with_google')}
          </StyledOAuthButton>
          <StyledOAuthButton
            backgroundcolor="#1877f2"
            fontcolor="white"
            color="success"
            variant="contained"
            startIcon={<Facebook size="28px" />}
            onClick={() => handleSignInWithFacebook()}
          >
            {t('auth_block.sign_in_with_facebook')}
          </StyledOAuthButton>

          <StyledOAuthButton
            backgroundcolor="#3E5B8D"
            fontcolor="white"
            variant="contained"
            startIcon={<Steam size="28px" />}
            onClick={() => handleSignInWithSteam()}
          >
            {t('auth_block.sign_in_with_steam')}
          </StyledOAuthButton>
        </Box>
        <Box display="flex" alignItems="center" justifyContent="center">
          <img src="/images/left-line-icon.png" alt="divider-left" />
          <Typography
            padding="0 1rem"
            fontWeight={500}
            color="#A7B1F4"
            variant="body2"
            textAlign="center"
          >
            {t('auth_block.or')}
          </Typography>
          <img src="/images/right-line-icon.png" alt="divider-right" />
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
        <Box display="flex" flexDirection="column" gap="5px" alignItems="right">
          <Typography variant="subtitle2" fontWeight={700}>{t('auth_block.password')}</Typography>
          <HypeInput
            placeholder={t('auth_block.password_placeholder')}
            inputType="password"
            lefticon={<Lock size="24px" />}
            error={!!error}
            backgroundcolor="#1C2147"
            onChange={handlePasswordChange}
          />
          <Box display="flex" justifyContent="right">
            <HypeButton
              textcolor="#91FF4D"
              fontWeight="600"
              fontSize="14px"
              width="150px"
              onClick={() => {
                dispatch(openModal({ content: <ForgetPasswordPopup />, id: 'forget-password-popup' }));
              }}
            >
              {t('auth_block.forgot_your_password')}
            </HypeButton>
          </Box>
        </Box>
        <Box display="flex" flexDirection="column" gap="10px">
          <HypeButton
            color="success"
            variant="contained"
            height="48px"
            texttransform="uppercase"
            startIcon={isLoading ? <CircularProgress size="20px" /> : <RocketLaunch size="20px" />}
            onClick={handleSign}
            disabled={isLoading}
          >
            {!isLoading && t('auth_block.sign_up')}
          </HypeButton>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light" align="center">
            {t('auth_block.no_account')}{' '}
            <HypeButton
              textcolor="#91FF4D"
              fontWeight="500"
              fontSize="14px"
              width="50px"
              onClick={handleSignUp}
            >
              {t('auth_block.sign_up')}
            </HypeButton>
          </Typography>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light">
            {t('auth_block.by_signing_in')}{' '}
            <HypeButton
              textcolor="#91FF4D"
              fontWeight="500"
              fontSize="14px"
              width="110px"
            >
              {t('auth_block.terms_of_service')}
            </HypeButton>{' '}
            {t('auth_block.and')}{' '}
            <HypeButton
              textcolor="#91FF4D"
              fontWeight="500"
              fontSize="14px"
              width="90px"
            >
              {t('auth_block.privacy_policy')}
            </HypeButton>
            {t('auth_block.general_prohibited')}
          </Typography>
        </Box>
      </Box>
      <StyledImageContainer>
        <Typography variant="h6" fontWeight={700}>{t('yesterday_users_cashed_out')}</Typography>
        <StyledMoneyContainer>
          <Typography fontSize="56px" fontWeight={800} color="black">
            ${yesterdayCashouts.toLocaleString('en-US')}
          </Typography>
        </StyledMoneyContainer>
      </StyledImageContainer>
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

export default SignInPopup;

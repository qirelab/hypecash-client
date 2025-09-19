'use client';

import React, { useEffect } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch, useSelector } from 'react-redux';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Facebook, Google, Lock, Message, RocketLaunch, Steam } from '@/icons';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { closeModal, openModal } from '@/store/slice/modal';
import { RootState } from '@/store/store';
import useStatistics from '@/hooks/use-statistics';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import SignUpPopup from '../SignUpPopup/SignUpPopup';
import ForgetPasswordPopup from '../ForgetPasswordPopup/ForgetPasswordPopup';
import {
  StyledImageContainer,
  StyledLeftContainer,
  StyledLink,
  StyledMainContainer,
  StyledMainTitle,
  StyledMoneyContainer,
  StyledOAuthButton,
} from './SignInPopup.styles';

const SignInPopup: React.FC<{ disableClose?: boolean }> = ({
  disableClose = false,
}) => {
  const steamRedirectUrl = process.env.NEXT_PUBLIC_SERVER + '/auth/steam/redirect';
  const { earning } = useSelector((state: RootState) => state.statisticSliceMode);
  const t = useTranslations();
  const dispatch = useDispatch();
  const {
    error, errorEmail, errorPassword,
    handleEmailChange, handlePasswordChange, loading,
    handleSignInWithGoogle, handleSignInWithFacebook,
    handleSignIn,
  } = useAuthLogic();

  useEffect(() => {
    if (error) {
      showSnackbar(error, 'error');
    }
  }, [error]);

  const handleSign = async () => {
    try {
      await handleSignIn();
      dispatch(closeModal('signin-popup'));
    } catch {
      return;
    }
  };

  const handleSignUp = async () => {
    dispatch(closeModal('signin-popup'));
    dispatch(openModal({
      content: <SignUpPopup disableClose={disableClose} />, id: 'signup-popup',
      withoutBackButton: true, fullScreenOnMobile: true, disableClose,
    }));
  };

  const { fetchEarning } = useStatistics();

  useEffect(() => {
    fetchEarning();
  }, []);

  return (
    <StyledMainContainer
      width="965px"
      maxWidth="100%"
      display="flex"
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          handleSign();
        }
      }}
    >
      <StyledLeftContainer width="50%" display="flex" flexDirection="column" gap="20px" padding="20px 10px">
        <StyledMainTitle variant="h5" fontWeight={900} textTransform="uppercase">
          {t('auth_block.sign')}{' '}
          <span>{t('auth_block.in')}</span>
        </StyledMainTitle>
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
            component="a"
            href={steamRedirectUrl}
            backgroundcolor="#3E5B8D"
            fontcolor="white"
            variant="contained"
            startIcon={<Steam size="28px" />}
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
            error={!!error || errorPassword}
            backgroundcolor="#1C2147"
            onChange={(e) => handlePasswordChange(e, 'signin')}
          />
          <Box display="flex" justifyContent="right">
            <HypeButton
              color="success"
              fontWeight="600"
              fontSize="14px"
              width="150px"
              onClick={() => {
                dispatch(openModal({ content: <ForgetPasswordPopup />, id: 'forget-password-popup', fullScreenOnMobile: true }));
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
            startIcon={<RocketLaunch size="20px" />}
            onClick={handleSign}
            isLoading={loading}
          >
            {t('auth_block.sign_in')}
          </HypeButton>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light" align="center">
            {t('auth_block.no_account')}{' '}
            <HypeButton
              color="success"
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
            <StyledLink href="/terms-of-service" onClick={() => dispatch(closeModal('signin-popup'))}>
              {t('auth_block.terms_of_service')}
            </StyledLink>
            {' '}
            {t('auth_block.and')}{' '}
            <StyledLink href="/privacy-policy" onClick={() => dispatch(closeModal('signin-popup'))}>
              {t('auth_block.privacy_policy')}
            </StyledLink>
            {t('auth_block.general_prohibited')}
          </Typography>
        </Box>
      </StyledLeftContainer>
      <StyledImageContainer>
        <Typography variant="h6" fontWeight={700}>{t('yesterday_users_cashed_out')}</Typography>
        <StyledMoneyContainer>
          <Typography fontSize="56px" fontWeight={800} color="black">
            {earning ?
              '$' + earning.cashoutsYesterday.toLocaleString('en-US') :
              <CircularProgress />
            }
          </Typography>
        </StyledMoneyContainer>
      </StyledImageContainer>
    </StyledMainContainer>
  );
};

export default SignInPopup;

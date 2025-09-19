'use client';

import React, { useEffect } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Facebook, Google, Lock, Message, RocketLaunch, Steam } from '@/icons';
import { StyledAuthAnimatedBox, StyledAuthList } from '@/components/Auth/AuthBlock.styles';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import ValidationItem from '@/components/Common/HypeValidationItem/HypeValidationItem';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import useStatistics from '@/hooks/use-statistics';
import { RootState } from '@/store/store';
import { Link } from '@/i18n/routing';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import { closeModal, openModal } from '@/store/slice/modal';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import SignInPopup from '../SignInPopup/SignInPopup';
import { StyledOAuthButton } from '../SignInPopup/SignInPopup.styles';
import {
  StyledContainerCheckBoxSignUpPopup,
  StyledImageContainer,
  StyledLeftContainer,
  StyledMainContainer,
  StyledMainTitle,
  StyledMoneyContainer,
} from './SignUpPopup.styles';

const SignUpPopup: React.FC<{ disableClose?: boolean }> = ({
  disableClose = false,
}) => {
  const steamRedirectUrl = process.env.NEXT_PUBLIC_SERVER + '/auth/steam/redirect';
  const searchParams = useSearchParams();
  const referral = searchParams.get('r');
  const t = useTranslations();
  const dispatch = useDispatch();
  const { earning } = useSelector((state: RootState) => state.statisticSliceMode);
  const {
    error, errorEmail, errorPassword,
    passwordValidation, showPasswordValidation,
    isChecked, showCheckBoxError,
    getState, handleCheckboxChange,
    handleEmailChange, handlePasswordChange,
    handleSignInWithGoogle, handleSignInWithFacebook,
    handleSignUp, loading,
  } = useAuthLogic();

  useEffect(() => {
    if (error) {
      showSnackbar(error, 'error');
    }
  }, [error]);

  const handleSign = async () => {
    try {
      await handleSignUp(referral);
      dispatch(closeModal('signup-popup'));
    } catch {
      return;
    }
  };

  const handleSignIn = async () => {
    dispatch(closeModal('signup-popup'));
    dispatch(openModal({
      content: <SignInPopup disableClose={disableClose} />, id: 'signin-popup',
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
      <StyledLeftContainer width="50%" display="flex" flexDirection="column" gap="20px" padding="30px 10px">
        <StyledMainTitle variant="h5" fontWeight={900} textTransform="uppercase">
          {t('auth_block.sign')}{' '}
          <span>{t('auth_block.up')}</span>
        </StyledMainTitle>
        <Box display="flex" flexDirection="column" gap="10px">
          <StyledOAuthButton
            backgroundcolor="white"
            fontcolor="#070C16"
            variant="contained"
            startIcon={<Google size="28px" />}
            onClick={() => handleSignInWithGoogle(referral)}
          >
            {t('auth_block.sign_up_with_google')}
          </StyledOAuthButton>
          <StyledOAuthButton
            backgroundcolor="#1877f2"
            fontcolor="white"
            color="success"
            variant="contained"
            startIcon={<Facebook size="28px" />}
            onClick={() => handleSignInWithFacebook(referral)}
          >
            {t('auth_block.sign_up_with_facebook')}
          </StyledOAuthButton>

          <StyledOAuthButton
            component="a"
            href={steamRedirectUrl}
            backgroundcolor="#3E5B8D"
            fontcolor="white"
            variant="contained"
            startIcon={<Steam size="28px" />}
          >
            {t('auth_block.sign_up_with_steam')}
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
            error={errorEmail.invalid}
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
            error={errorPassword}
            backgroundcolor="#1C2147"
            onChange={handlePasswordChange}
          />
        </Box>
        <StyledAuthAnimatedBox
          maxHeight={showPasswordValidation ? '400px' : '0px'}
          padding="0 20px"
          display="flex"
          flexDirection="column"
          gap="10px"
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
          <StyledContainerCheckBoxSignUpPopup>
            <HypeCheckbox
              color={showCheckBoxError ? 'error' : 'success'}
              checked={isChecked}
              onChange={handleCheckboxChange}
              label={
                <Typography
                  color="#A7B1F4"
                  variant="body2"
                  textAlign="left"
                  lineHeight="1.5"
                >
                  {t('auth_block.checkbox_agreement_policy_and_terms_part')}{' '}
                  <Link color="success" href="/terms-of-service" target="_blank" rel="noopener noreferrer">
                    {t('auth_block.terms_of_service')}
                  </Link>{' '}
                  {t('auth_block.and')}{' '}
                  <Link color="success" href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                    {t('auth_block.privacy_policy')}
                  </Link>
                </Typography>
              }
            />
            {showCheckBoxError && (
              <Typography color="error" variant="body2" textAlign="left" marginTop="5px">
                {t('auth_block.error_agreement_privacy_and_terms_checkbox')}
              </Typography>
            )}
          </StyledContainerCheckBoxSignUpPopup>
        </StyledAuthAnimatedBox>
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
            {t('auth_block.sign_up')}
          </HypeButton>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light" align="center">
            {t('auth_block.get_an_account')}{' '}
            <HypeButton
              color="success"
              fontWeight="500"
              fontSize="14px"
              width="50px"
              onClick={handleSignIn}
            >
              {t('auth_block.sign_in')}
            </HypeButton>
          </Typography>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light">
            {t('auth_block.users_are_prohibited')}
          </Typography>
        </Box>
      </StyledLeftContainer>
      <StyledImageContainer showpasswordvalidation={showPasswordValidation}>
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

export default SignUpPopup;

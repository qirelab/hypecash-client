'use client';
import { Box, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Facebook, Google, Lock, Message, RocketLaunch } from '@/icons';
import ValidationItem from '@/components/Common/HypeValidationItem/HypeValidationItem';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import {
  StyledAuthAnimatedBox, StyledAuthAnimatedInput,
  StyledAuthButton, StyledAuthBoxContainer, StyledAuthForm,
  StyledAuthList, StyledOAuthFacebook, StyledOAuthGoogle,
  StyledAuthSpan,
} from './AuthBlock.styles';
import { useAuthLogic } from './useAuthLogic';

const AuthBlock: React.FC = () => {
  const t = useTranslations('auth_block');
  const searchParams = useSearchParams();
  const referral = searchParams.get('r');
  const {
    errorEmail,
    errorPassword,
    passwordValidation,
    isChecked,
    showPasswordValidation,
    emailFocused,
    showCheckBoxError,
    setEmailFocused,
    handleEmailChange,
    getState,
    handlePasswordChange,
    handleCheckboxChange,
    handleSignInWithGoogle,
    handleSignInWithFacebook,
    handleSignUp,
    loading, error,
  } = useAuthLogic();

  useEffect(() => {
    if (error) {
      showSnackbar(error, 'error');
    }
  }, [error]);

  return (
    <StyledAuthBoxContainer
      maxWidth="480px"
      width="100%"
      padding="10px"
      borderRadius="20px"
      border="3px solid #4d5492"
      overflow="hidden"
    >
      <Box
        display="flex"
        flexDirection="column"
        gap="10px"
        justifyContent="center"
        alignItems="center"
      >
        <Typography
          variant="h5"
          fontWeight={900}
          textTransform="uppercase"
          textAlign="center"
        >
          <StyledAuthSpan color="#91FF4D">{t('sign_up')} </StyledAuthSpan>
          <StyledAuthSpan>{t('for_free')}</StyledAuthSpan>
        </Typography>
      </Box>

      <StyledAuthForm>
        <HypeInput
          placeholder={t('email_placeholder')}
          inputType="text"
          lefticon={<Message size="24px" />}
          error={errorEmail.invalid}
          onFocus={() => setEmailFocused(true)}
          onChange={handleEmailChange}
        />
        {errorEmail.invalid && (
          <Typography color="error" variant="body2" textAlign="left">
            {errorEmail.message}
          </Typography>
        )}
        <StyledAuthAnimatedInput
          maxheight={emailFocused ? '200px' : '0px'}
          placeholder={t('password_placeholder')}
          inputType="password"
          error={errorPassword}
          lefticon={<Lock size="24px" />}
          onChange={handlePasswordChange}
        />
        <StyledAuthAnimatedBox
          maxHeight={emailFocused ? '400px' : '0px'}
          padding="0 20px"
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
                {t('checkbox_agreement_policy_and_terms_part')}{' '}
                <Link color="success" href="/terms-of-service">
                  {t('terms_of_service')}
                </Link>{' '}
                {t('and')}{' '}
                <Link color="success" href="/privacy-policy">
                  {t('privacy_policy')}
                </Link>
              </Typography>
            }
          />
          {showCheckBoxError && (
            <Typography color="error" variant="body2" textAlign="left">
              {t('error_agreement_privacy_and_terms_checkbox')}
            </Typography>
          )}
          <Typography
            variant="body2"
            color="#A7B1F4"
            textAlign="left"
            lineHeight="1.5"
            marginTop="10px"
          >
            {t('personal_data_info')}{' '}
            <Link color="success" href="/privacy-policy">
              {t('privacy_policy')}
            </Link>
          </Typography>
        </StyledAuthAnimatedBox>
        <StyledAuthButton
          width="100%"
          height="48px"
          variant="contained"
          color="success"
          startIcon={<RocketLaunch size="20px" />}
          fontSize="14px"
          texttransform="uppercase"
          isLoading={loading}
          onClick={() => {
            handleSignUp(referral).catch(() => {
            });
          }}
        >
          {t('start_button')}
        </StyledAuthButton>
      </StyledAuthForm>
      <Box display="flex" alignItems="center" justifyContent="center" margin="20px 0">
        <img src="/images/left-line-icon.png" alt="divider-left" />
        <Typography
          padding="0 1rem"
          fontWeight={500}
          color="#A7B1F4"
          variant="body2"
          textAlign="center"
        >
          {t('or')}
        </Typography>
        <img src="/images/right-line-icon.png" alt="divider-right" />
      </Box>

      <Box display="flex" flexDirection="column" gap="10px">
        <StyledOAuthGoogle
          height="48px"
          width="100%"
          variant="contained"
          startIcon={<Google size="28px" />}
          onClick={() => handleSignInWithGoogle()}
        >
          {t('sign_up_with_google')}
        </StyledOAuthGoogle>
        <StyledOAuthFacebook
          height="48px"
          width="100%"
          variant="contained"
          startIcon={<Facebook size="28px" />}
          onClick={() => handleSignInWithFacebook()}
        >
          {t('sign_up_with_facebook')}
        </StyledOAuthFacebook>
      </Box>
    </StyledAuthBoxContainer>
  );
};

export default AuthBlock;

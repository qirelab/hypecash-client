import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Snackbar, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Facebook, Google, Lock, Message, RocketLaunch, Steam } from '@/icons';
import { StyledAuthAnimatedBox, StyledAuthList } from '@/components/Auth/AuthBlock.styles';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import ValidationItem from '@/components/Common/HypeValidationItem/HypeValidationItem';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import { Link } from '@/i18n/routing';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import { closeModal, openModal } from '@/store/slice/modal';
import staticData from '@/store/static/static.json';
import SignInPopup from '../SignInPopup/SignInPopup';
import { StyledOAuthButton } from '../SignInPopup/SignInPopup.styles';
import {  StyledContainerCheckBoxSignUpPopup, StyledImageContainer, StyledMoneyContainer } from './SignUpPopup.styles';

const SignUpPopup: React.FC = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const {
    error, errorEmail, errorPassword,
    passwordValidation, showPasswordValidation,
    isChecked, showCheckBoxError,
    getState, handleCheckboxChange,
    handleEmailChange, handlePasswordChange,
    handleSignInWithGoogle, handleSignInWithFacebook,
    handleSignInWithSteam, handleSignUp, loading,
  } = useAuthLogic();
  const { yesterdayCashouts } = staticData;
  const [isLoading, setIsLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(!!error);

  useEffect(() => {
    if (error) {
      setOpenSnackbar(true);
    }
  }, [error]);

  const handleSign = async () => {
    setIsLoading(true);
    handleSignUp().then(() => {
      dispatch(closeModal('signup-popup'));
    }).catch(() => {
      setIsLoading(false);
    });
  };

  const handleSignIn = async () => {
    dispatch(closeModal('signup-popup'));
    dispatch(openModal({ content: <SignInPopup />, id: 'signin-popup' }));
  };

  return (
    <Box width="965px" display="flex">
      <Box width="50%" display="flex" flexDirection="column" gap="20px" padding="30px 10px">
        <HeaderTitle variant="h5" fontWeight={900} textTransform="uppercase">
          {t('auth_block.sign')}{' '}
          <span>{t('auth_block.up')}</span>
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
            {!isLoading && t('auth_block.sign_up')}
          </HypeButton>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light" align="center">
            {t('auth_block.get_an_account')}{' '}
            <HypeButton
              textcolor="#91FF4D"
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
      </Box>
      <StyledImageContainer showpasswordvalidation={showPasswordValidation}>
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

export default SignUpPopup;

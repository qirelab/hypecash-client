import React, { useEffect, useState } from 'react';
import { Box, Snackbar, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Facebook, Google, Lock, Message, RocketLaunch, Steam } from '@/icons';
import { StyledAuthAnimatedBox, StyledAuthAnimatedInput, StyledOAuthFacebook, StyledOAuthGoogle, StyledOAuthSteam } from '@/components/Auth/AuthBlock.styles';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import { closeModalState } from '@/store/slice/modal';
import { StyledAuthList, StyledImageContainer, StyledMoneyContainer } from './SignUpPopup.styles';
import ValidationItem from '@/components/Common/HypeValidationItem/HypeValidationItem';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import { Link } from '@/i18n/routing';
import { useAuthLogic } from '../useAuthLogic';

const SignUpPopup: React.FC = () => {
  const t = useTranslations();
  const yesterdayCashouts = 182235;
  const dispatch = useDispatch();
  const {
    error, errorEmail, errorPassword, emailFocused,
    passwordValidation, showPasswordValidation,
    isChecked, showCheckBoxError,
    getState, handleCheckboxChange, setEmailFocused,
    handleEmailChange, handlePasswordChange,
    handleSignInWithGoogle, handleSignInWithFacebook,
    handleSignInWithSteam, handleSignUp,
  } = useAuthLogic();
  const [openSnackbar, setOpenSnackbar] = useState(!!error);

  useEffect(() => {
    if (error) {
      setOpenSnackbar(true);
    }
  }, [error]);

  // const handleSign = async () => {
  //   handleSignIn().then(() => {
  //     dispatch(closeModalState());
  //   });
  // };

  return (
    <Box width="965px" display="flex">
      <Box width="50%" display="flex" flexDirection="column" gap="20px" padding="30px 10px">
        <HeaderTitle variant="h5" fontWeight={900} textTransform="uppercase">
          {t('auth_block.sign')}{' '}
          <span>{t('auth_block.up')}</span>
        </HeaderTitle>
        <Box display="flex" flexDirection="column" gap="10px">
          <StyledOAuthGoogle
            height="48px"
            width="100%"
            variant="contained"
            startIcon={<Google size="28px" />}
            onClick={() => handleSignInWithGoogle()}
          >
            {t('auth_block.sign_up_with_google')}
          </StyledOAuthGoogle>
          <StyledOAuthFacebook
            height="48px"
            width="100%"
            variant="contained"
            startIcon={<Facebook size="28px" />}
            onClick={() => handleSignInWithFacebook()}
          >
            {t('auth_block.sign_up_with_facebook')}
          </StyledOAuthFacebook>

          <StyledOAuthSteam
            height="48px"
            width="100%"
            variant="contained"
            startIcon={<Steam size="28px" />}
            onClick={() => handleSignInWithSteam()}
          >
            {t('auth_block.sign_up_with_steam')}
          </StyledOAuthSteam>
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
            leftIcon={<Message size="24px" />}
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
            leftIcon={<Lock size="24px" />}
            error={!!error || errorPassword}
            backgroundcolor="#1C2147"
            onChange={handlePasswordChange}
          />
        </Box>
        <StyledAuthAnimatedBox
          maxHeight={showPasswordValidation ? '400px' : '0px'}
          padding="0 20px"
          display='flex'
          flexDirection='column'
          gap='20px'
        >
          <StyledAuthList
            maxHeight={showPasswordValidation ? '200px' : '0px'}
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
                {t('auth_block.checkbox_agreement_policy_and_terms_part')}{' '}
                <Link color="success" href="/terms-of-service">
                  {t('auth_block.terms_of_service')}
                </Link>{' '}
                {t('auth_block.and')}{' '}
                <Link color="success" href="/privacy-policy">
                  {t('auth_block.privacy_policy')}
                </Link>
              </Typography>
            }
          />
          {showCheckBoxError && (
            <Typography color="error" variant="body2" textAlign="left">
              {t('auth_block.error_agreement_privacy_and_terms_checkbox')}
            </Typography>
          )}
        </StyledAuthAnimatedBox>
        <Box display="flex" flexDirection="column" gap="10px">
          <HypeButton
            color="success"
            variant="contained"
            height="48px"
            texttransform="uppercase"
            startIcon={<RocketLaunch size="20px" />}
            onClick={handleSignUp}
          >
            {t('auth_block.sign_up')}
          </HypeButton>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light" align="center">
            {t('auth_block.get_an_account')}{' '}
            <HypeButton
              textcolor="#91FF4D"
              fontweight="500"
              fontsize="14px"
              width="50px"
            >
              {t('auth_block.sign_up')}
            </HypeButton>
          </Typography>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light">
            {t('auth_block.users_are_prohibited')}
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

export default SignUpPopup;

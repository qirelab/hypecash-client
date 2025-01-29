import React, { useEffect, useState } from 'react';
import { Box, Snackbar, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Facebook, Google, Lock, Message, RocketLaunch, Steam } from '@/icons';
import { StyledOAuthFacebook, StyledOAuthGoogle, StyledOAuthSteam } from '@/components/Auth/AuthBlock.styles';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import { closeModalState } from '@/store/slice/modal';
import { StyledImageContainer, StyledMoneyContainer } from './SignInPopup.styles';

const SignInPopup: React.FC = () => {
  const t = useTranslations();
  const yesterdayCashouts = 182235;
  const dispatch = useDispatch();
  const {
    error, errorEmail, errorPassword,
    handleEmailChange, handlePasswordChange,
    handleSignInWithGoogle, handleSignInWithFacebook,
    handleSignInWithSteam, handleSignIn,
  } = useAuthLogic();
  const [openSnackbar, setOpenSnackbar] = useState(!!error);

  useEffect(() => {
    if (error) {
      setOpenSnackbar(true);
    }
  }, [error]);

  const handleSign = async () => {
    handleSignIn().then(() => {
      dispatch(closeModalState());
    });
  };

  return (
    <Box width="965px" display="flex">
      <Box width="50%" display="flex" flexDirection="column" gap="20px" padding="20px 10px">
        <HeaderTitle variant="h5" fontWeight={900} textTransform="uppercase">
          {t('auth_block.sign')}{' '}
          <span>{t('auth_block.in')}</span>
        </HeaderTitle>
        <Box display="flex" flexDirection="column" gap="10px">
          <StyledOAuthGoogle
            height="48px"
            width="100%"
            variant="contained"
            startIcon={<Google size="28px" />}
            onClick={() => handleSignInWithGoogle()}
          >
            {t('auth_block.sign_in_with_google')}
          </StyledOAuthGoogle>
          <StyledOAuthFacebook
            height="48px"
            width="100%"
            variant="contained"
            startIcon={<Facebook size="28px" />}
            onClick={() => handleSignInWithFacebook()}
          >
            {t('auth_block.sign_in_with_facebook')}
          </StyledOAuthFacebook>

          <StyledOAuthSteam
            height="48px"
            width="100%"
            variant="contained"
            startIcon={<Steam size="28px" />}
            onClick={() => handleSignInWithSteam()}
          >
            {t('auth_block.sign_in_with_steam')}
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
          <Box display="flex" justifyContent="right">
            <HypeButton
              textcolor="#91FF4D"
              fontweight="600"
              fontsize="14px"
              width="150px"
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
          >
            {t('auth_block.sign_in')}
          </HypeButton>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light" align="center">
            {t('auth_block.no_account')}{' '}
            <HypeButton
              textcolor="#91FF4D"
              fontweight="500"
              fontsize="14px"
              width="50px"
            >
              {t('auth_block.sign_in')}
            </HypeButton>
          </Typography>
          <Typography variant="subtitle2" fontWeight={500} color="primary.light">
            {t('auth_block.by_signing_in')}{' '}
            <HypeButton
              textcolor="#91FF4D"
              fontweight="500"
              fontsize="14px"
              width="110px"
            >
              {t('auth_block.terms_of_service')}
            </HypeButton>{' '}
            {t('auth_block.and')}{' '}
            <HypeButton
              textcolor="#91FF4D"
              fontweight="500"
              fontsize="14px"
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

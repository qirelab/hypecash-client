'use client';

import { Button, TextField, Box, Typography, IconButton } from '@mui/material';
import { FirebaseError } from 'firebase/app';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState, useTransition } from 'react';
import { api } from '@/configs/api';
import { signInWithFacebook, signInWithGoogle } from '@/configs/firebase-config';
import { useAuthStore } from '@/hooks/use-auth-store';
import styles from './authblock.module.scss';
import { useTranslations } from 'next-intl';

const AuthBlock: React.FC = () => {
  const t = useTranslations('AuthBlock');
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [error, setError] = useState('');
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorPassword, setErrorPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const authStore = useAuthStore();

  const validateEmail = (value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const loginMutation = api.login.useMutation({
    onSuccess(data) {
      authStore.set({
        status: 'authenticated',
        user: data.body,
      });
    },
  });

  async function handleSignInWithGoogle(): Promise<void> {
    try {
      setError('');
      const userCredentials = await signInWithGoogle();
      const accessToken = await userCredentials.user.getIdToken();
      await loginMutation.mutateAsync({
        headers: {
          authorization: `Bearer ${accessToken}`,
        },
        body: null,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError(t('error_ unknown'));
      }
    }
  }

  async function handleSignInWithFacebook(): Promise<void> {
    try {
      setError('');
      const userCredentials = await signInWithFacebook();
      const accessToken = await userCredentials.user.getIdToken();
      await loginMutation.mutateAsync({
        headers: {
          authorization: `Bearer ${accessToken}`,
        },
        body: null,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError(t('error_ unknown'));
      }
    }
  }

  async function handleSignUp(): Promise<void> {
    try {
      setError('');
      setErrorPassword(false);
      setErrorEmail(false);
      if (!validateEmail(email)) {
        setErrorEmail(true);
        return;
      }
      if (password.length < 6) {
        setErrorPassword(true);
        return;
      }
      const auth = getAuth();
      const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
      const accessToken = await userCredentials.user.getIdToken();
      await loginMutation.mutateAsync({
        headers: {
          authorization: `Bearer ${accessToken}`,
        },
        body: null,
      });
    } catch (error: unknown) {
      if (error instanceof FirebaseError && error.code === 'auth/email-already-in-use') {
        await handleSignIn();
      } else if (error instanceof Error) {
        setError(error.message);
        console.log(error.message);
      } else {
        setError(t('error_ unknown'));
      }
    }
  }

  async function handleSignIn(): Promise<void> {
    try {
      setError('');
      const auth = getAuth();
      const userCredentials = await signInWithEmailAndPassword(auth, email, password);
      const accessToken = await userCredentials.user.getIdToken();
      await loginMutation.mutateAsync({
        headers: {
          authorization: `Bearer ${accessToken}`,
        },
        body: null,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError(t('error_ unknown'));
      }
    }
  }

  const handleClickShowPassword = () => setShowPassword((prev) => !prev);
  return (
    <Box className={styles.mainContainer}>
      <Box className={styles.container}>
        <Box className={styles.textContainer}>
          <Typography variant="h5" className={styles.title}>
            <span style={{ color: '#91FF4D' }}>{t('sign_up')} </span>
            <span>{t('for_free')}</span>
          </Typography>
          <Typography variant="body1" className={styles.subTitle}>
            {t('subtitle')}
          </Typography>
        </Box>

        <Box className={styles.backgroundImage} />

        <form className={styles.form}>
          <TextField
            variant="outlined"
            fullWidth
            placeholder={t('email_placeholder')}
            id="email"
            onFocus={() => setEmailFocused(true)}
            InputProps={{
              startAdornment: (
                <Box className={styles.inputAdornment}>
                  {!!errorEmail || !!error ? (<img src="/images/email-icon-error.png" alt="Icon" />)
                    : (<img src="/images/email-icon.png" alt="Icon" />)}
                  <span className={styles.inputDivider}></span>
                </Box>
              ),
            }}
            className={styles.textField}
            required
            onChange={(e) => setEmail(e.target.value)}
            error={!!errorEmail || !!error}
          />

          {emailFocused && (
            <TextField
              variant="outlined"
              fullWidth
              placeholder={t('password_placeholder')}
              id="password"
              type={showPassword ? 'text' : 'password'}
              InputProps={{
                startAdornment: (
                  <Box className={styles.inputAdornment}>
                    {!!errorPassword || !!error ? (<img src="/images/password-icon-error.png" alt="Icon" />)
                      : (<img src="/images/password-icon.png" alt="Icon" />)}
                    <span className={styles.inputDivider}></span>
                  </Box>
                ),
                endAdornment: (
                  <IconButton
                    className={styles.endAdornment}
                    onClick={handleClickShowPassword}
                  >
                    {showPassword ? <img src="/images/eye-off.png" alt="Icon" /> : <img src="/images/eye-on.png" alt="Icon" />}
                  </IconButton>
                ),
              }}
              className={styles.textField}
              error={!!errorPassword || !!error}
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          )}
          {error && (
            <Typography color="error" align="center">
              {error}
            </Typography>
          )}
          <Button
            fullWidth
            variant="contained"
            color="success"
            className={styles.startButton}
            startIcon={<img src="/images/rocket-icon.png" alt="Start" />}
            onClick={() => handleSignUp()}>
            {t('start_button')}
          </Button>
        </form>

        <Box className={styles.divider}>
          <img src="/images/left-line-icon.png"></img>
          <Typography variant="body2" className={styles.text}>
            {t('or')}
          </Typography>
          <img src="/images/rigth-line-icon.png"></img>
        </Box>

        <Box className={styles.authbuttons}>
          <Button
            fullWidth
            variant="contained"
            className={styles.googlebutton}
            onClick={() => handleSignInWithGoogle()}>
            <img src="/images/google-icon.png" alt="Google" />
            {t('google_button')}
          </Button>
          <Button
            fullWidth
            variant="contained"
            className={styles.facebookbutton}
            onClick={() => handleSignInWithFacebook()}
          >
            <img src="/images/facebook-icon.png" alt="Facebook" />
            {t('facebook_button')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default AuthBlock;

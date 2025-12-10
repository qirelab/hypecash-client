/* eslint-disable max-lines */
'use client';
import { useState, ChangeEvent } from 'react';
import { FirebaseError } from 'firebase/app';
import { useTranslations, useLocale } from 'next-intl';
import { AxiosError } from 'axios';
import { useDispatch } from 'react-redux';
import { createUserWithEmailAndPassword, getAuth, signInWithCustomToken, signInWithEmailAndPassword } from 'firebase/auth';
import { api } from '@/configs/api';
import { signInWithGoogle, signInWithFacebook } from '@/configs/firebase-config';
import { useAuthStore } from '@/hooks/use-auth-store';
import LocalStorage from '@/store/storage/storage';
import { handleResetPassword as fetchResetPassword, handleIntervalCheck } from '@/api/user';
import { closeAllModals } from '@/store/slice/modal';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { useRouter } from '@/i18n/routing';
import { invalidEmail } from '@/utils/serverUtils';
import { useUtils } from '@/utils/utils';

interface PasswordValidation {
  hasMinimumLength: { valid: boolean; rule: string };
  hasNumber: { valid: boolean; rule: string };
  hasUpperCase: { valid: boolean; rule: string };
  hasLowerCase: { valid: boolean; rule: string };
}

export function useAuthLogic() {
  const t = useTranslations('auth_block');
  const locale = useLocale();
  const router = useRouter();
  const authStore = useAuthStore();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [showPasswordValidation, setShowPasswordValidation] = useState(false);
  const [secondAttempt, setSecondAttempt] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [showCheckBoxError, setShowCheckBoxError] = useState(false);
  const [error, setError] = useState('');
  const [errorEmail, setErrorEmail] = useState({ invalid: false, message: '' });
  const [errorPassword, setErrorPassword] = useState(false);
  const { getParamsFromURL } = useUtils();

  const [passwordValidation, setPasswordValidation] = useState<PasswordValidation>({
    hasMinimumLength: {
      valid: false,
      rule: 'Must have at least 8 characters',
    },
    hasNumber: {
      valid: false,
      rule: 'Must have at least 1 number',
    },
    hasUpperCase: {
      valid: false,
      rule: 'Must have at least 1 uppercase letter',
    },
    hasLowerCase: {
      valid: false,
      rule: 'Must have at least 1 lowercase letter',
    },
  });

  const loginMutation = api.login.useMutation({
    onSuccess(data) {
      authStore.set({
        status: 'authenticated',
        user: data.body,
      });
      LocalStorage.init(data.body.uid);
    },
  });

  const mobileLoginMutation = api.mobileLogin.useMutation();

  const handleLogin = async ({
    accessToken,
    referral,
  }: {
    accessToken: string;
    referral: string | null;
  }) => {
    const { device } = getParamsFromURL('device');
    if (device && device === 'AndroidApp') {
      const res = await mobileLoginMutation.mutateAsync({
        headers: { authorization: `Bearer ${accessToken}` },
        body: { referral },
      });
      const { redirectUrl } = res.body;

      if (redirectUrl) {
        window.location.href = redirectUrl;
      }
      return;
    }

    await loginMutation.mutateAsync({
      headers: { authorization: `Bearer ${accessToken}` },
      body: { referral },
    });
  };

  const hasAnyInvalidPassword = (test: PasswordValidation): boolean => {
    return Object.values(test).some((item) => !item.valid);
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    flag: 'reset' | 'sign' = 'sign'
  ): void => {
    const newEmail = e.target.value.trim();
    setEmail(newEmail);

    if (secondAttempt) {
      setErrorEmail({
        invalid: invalidEmail(newEmail),
        message: newEmail === ''
          ? t('email_validation.required')
          : flag === 'sign'
            ? t('email_validation.invalid')
            : t('email_validation.incorrect'),
      });
    }
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
    setShowCheckBoxError(!event.target.checked);
  };

  async function handleSignInWithGoogle(referral: string | null = null): Promise<void> {
    try {
      setError('');
      const userCredentials = await signInWithGoogle();
      const accessToken = await userCredentials.user.getIdToken();
      await handleLogin({ accessToken, referral });
      dispatch(closeAllModals());
      router.push('/dashboard/earn');
    } catch (error: unknown) {
      if (
        error instanceof FirebaseError &&
        (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request')
      ) {
        return;
      }
      setError(error instanceof Error ? error.message : t('error_unknown'));
    }
  }

  async function handleSignInWithSteam(token: string, referral: string | null = null): Promise<void> {
    setError('');
    try {
      const auth = getAuth();
      const userCredentials = await signInWithCustomToken(auth, token);
      const accessToken = await userCredentials.user.getIdToken();

      await handleLogin({ accessToken, referral });
      dispatch(closeAllModals());
      router.push('/dashboard/earn');
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : t('error_unknown'));
      throw error instanceof Error ? error : new Error(t('error_unknown'));
    }
  }

  async function handleReauthWithCustomToken(token: string): Promise<void> {
    setError('');
    try {
      const auth = getAuth();
      const userCredentials = await signInWithCustomToken(auth, token);
      const accessToken = await userCredentials.user.getIdToken();

      await handleLogin({ accessToken, referral: null });
      dispatch(closeAllModals());
      router.push('/dashboard/earn');
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : t('error_unknown'));
      throw error instanceof Error ? error : new Error(t('error_unknown'));
    }
  }

  async function handleSignInWithFacebook(referral: string | null = null): Promise<void> {
    try {
      setError('');
      const userCredentials = await signInWithFacebook();
      const accessToken = await userCredentials.user.getIdToken();

      await handleLogin({ accessToken, referral });
      dispatch(closeAllModals());
      router.push('/dashboard/earn');
    } catch (error: unknown) {
      if (
        error instanceof FirebaseError &&
        (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request')
      ) {
        return;
      }
      setError(error instanceof Error ? error.message : t('error_unknown'));
    }
  }

  async function handleSignUp(referral: string | null = null): Promise<void> {
    setLoading(true);
    try {
      setError('');
      let flag = false;

      if (hasAnyInvalidPassword(passwordValidation)) {
        setErrorPassword(true);
        flag = true;
      }

      if (!isChecked) {
        setShowCheckBoxError(true);
        flag = true;
      }

      if (email === '') {
        setErrorEmail({
          invalid: true,
          message: t('email_validation.required'),
        });
        flag = true;
      } else if (invalidEmail(email)) {
        setErrorEmail({
          invalid: true,
          message: t('email_validation.invalid'),
        });
        flag = true;
      }

      if (flag) {
        setSecondAttempt(true);
        setShowPasswordValidation(true);
        throw new Error('Validation failed');
      }

      await handleIntervalCheck();

      const auth = getAuth();
      const userCredentials = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const accessToken = await userCredentials.user.getIdToken();

      await handleLogin({ accessToken, referral });
      router.push('/dashboard/earn');

    } catch (error: unknown) {
      if (error instanceof FirebaseError) {
        if (error.code === 'auth/email-already-in-use')
          setError(t('account_already_exist'));
        else if (error.code === 'auth/invalid-email') {
          setError(t('email_validation.invalid'));
        } else {
          setError(error.message);
        }
      } else if (error instanceof AxiosError) {
        setError(Array.isArray(error.response?.data.message)
          ? error.response?.data.message[0]
          : error.response?.data?.message || error.message);
      }
      throw error;
    } finally {
      setLoading(false);
    }
  }

  async function handleSignIn(): Promise<void> {
    setLoading(true);
    try {
      setError('');
      setErrorEmail({ invalid: false, message: '' });
      setErrorPassword(false);
      let flag = false;
      if (email === '') {
        setErrorEmail({
          invalid: true,
          message: t('email_validation.required'),
        });
        flag = true;
      } else if (invalidEmail(email)) {
        setErrorEmail({
          invalid: true,
          message: t('email_validation.invalid'),
        });
        flag = true;
      }
      if (password === '') {
        setErrorPassword(true);
        flag = true;
      }
      if (flag) {
        setSecondAttempt(true);
        setLoading(false);
        throw new Error('Validation failed');
      }

      const auth = getAuth();
      const userCredentials = await signInWithEmailAndPassword(auth, email, password);
      const accessToken = await userCredentials.user.getIdToken();

      await handleLogin({ accessToken, referral: null });

      router.push('/dashboard/earn');
    } catch (error: unknown) {
      if (error instanceof FirebaseError) {
        setError(t('error_incorrect'));
      } else if (error instanceof AxiosError) {
        setError(Array.isArray(error.response?.data.message)
          ? error.response?.data.message[0]
          : error.response?.data?.message || error.message);
      }
      throw error;
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(): Promise<void> {
    setLoading(true);
    try {
      setError('');
      setErrorEmail({ invalid: false, message: '' });
      let flag = false;
      if (email === '') {
        setErrorEmail({
          invalid: true,
          message: t('email_validation.required'),
        });
        flag = true;
      } else if (invalidEmail(email)) {
        setErrorEmail({
          invalid: true,
          message: t('email_validation.invalid'),
        });
        flag = true;
      }
      if (flag) {
        setSecondAttempt(true);
        throw new Error('Validation failed');
      }
      await fetchResetPassword(email, locale);
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        if (error.status === 400) {
          if (Array.isArray(error.response?.data.message)) {
            setError(error.response?.data.message[0]);
          } else {
            setError(error.response?.data.message);
          }
        }
        showSnackbar(Array.isArray(error.response?.data.message)
          ? error.response?.data.message[0]
          : error.response?.data?.message || error.message, 'error');
      }
      throw error;
    } finally {
      setLoading(false);
    }
  }

  const getState = (valid: boolean): 'error' | 'success' | 'info' => {
    if (valid) return 'success';
    return secondAttempt ? 'error' : 'info';
  };

  const handlePasswordChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    flag: 'signin' | 'signup' | 'change-password' = 'signup'
  ): void => {
    const newPassword = e.target.value.trim();
    setPassword(newPassword);

    if (flag === 'signup') {
      setShowPasswordValidation(true);
      const updatedValidation: PasswordValidation = {
        hasMinimumLength: {
          valid: newPassword.length >= 8,
          rule: t('password_validation.min_length'),
        },
        hasNumber: {
          valid: /\d/.test(newPassword),
          rule: t('password_validation.number'),
        },
        hasUpperCase: {
          valid: /[A-Z]/.test(newPassword),
          rule: t('password_validation.uppercase'),
        },
        hasLowerCase: {
          valid: /[a-z]/.test(newPassword),
          rule: t('password_validation.lowercase'),
        },
      };

      setPasswordValidation(updatedValidation);

      if (secondAttempt && hasAnyInvalidPassword(updatedValidation)) {
        setErrorPassword(true);
        return;
      }
    } else if (flag === 'change-password') {
      const updatedValidation: PasswordValidation = {
        hasMinimumLength: {
          valid: newPassword.length >= 8,
          rule: t('password_validation.min_length'),
        },
        hasNumber: {
          valid: /\d/.test(newPassword),
          rule: t('password_validation.number'),
        },
        hasUpperCase: {
          valid: /[A-Z]/.test(newPassword),
          rule: t('password_validation.uppercase'),
        },
        hasLowerCase: {
          valid: /[a-z]/.test(newPassword),
          rule: t('password_validation.lowercase'),
        },
      };
      setShowPasswordValidation(hasAnyInvalidPassword(updatedValidation));
      setPasswordValidation(updatedValidation);

      if (secondAttempt && hasAnyInvalidPassword(updatedValidation)) {
        setErrorPassword(true);
        return;
      }
    } else {
      if (newPassword === '') {
        setErrorPassword(true);
        return;
      }
    }

    setErrorPassword(false);
  };

  return {
    email,
    password,
    error,
    errorEmail,
    errorPassword,
    passwordValidation,
    isChecked,
    showPasswordValidation,
    emailFocused,
    secondAttempt,
    showCheckBoxError,
    setEmailFocused,
    getState,
    handleEmailChange,
    handleCheckboxChange,
    handlePasswordChange,
    handleSignInWithGoogle,
    handleSignInWithFacebook,
    handleSignUp,
    handleSignInWithSteam,
    handleSignIn,
    setShowPasswordValidation,
    hasAnyInvalidPassword,
    setErrorPassword,
    setSecondAttempt,
    loginMutation,
    loading,
    handleReauthWithCustomToken,
    handleResetPassword,
    setEmail,
  };
}
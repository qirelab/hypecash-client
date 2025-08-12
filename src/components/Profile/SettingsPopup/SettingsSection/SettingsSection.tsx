import React, { useState, useRef } from 'react';
import { Box, Typography } from '@mui/material';
import ReCAPTCHA from 'react-google-recaptcha';
import { useTranslations } from 'next-intl';
import { AxiosError } from 'axios';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { Check, Close } from '@/icons';
import { handleUserUpdate, handleVerifyEmail } from '@/api/user';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import {
  SettingsProps, StyledBackgroundContainer,
  StyledIconContainer, StyledInfoContainer, StyledRow,
  StyledRowWithBorder,
} from './SettingsSection.styles';

const SettingsSection: React.FC<SettingsProps> = ({ title, items, openEmailEdit, setOpenEmailEdit }) => {
  const tProfile = useTranslations('profile_settings');
  const [loadingEmail, setLoadingEmail] = useState(false);
  const t = useTranslations('');
  const { user } = useAuthStore();
  const [token, setToken] = useState<string | null>(null);
  const { uid, emailVerified, email } = user!;
  const [emailEdit, setEmailEdit] = useState(email);
  const { handleReauthWithCustomToken } = useAuthLogic();
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleVerify = () => {
    handleVerifyEmail(token).then(({ data: { message } }
    ) => {
      showSnackbar(message, 'success');
      recaptchaRef.current?.reset();
    }).catch((error: AxiosError<{ message: string }>) => {
      showSnackbar(error.response?.data?.message || error.message, 'error');
      recaptchaRef.current?.reset();
    });
    setToken(null);
  };

  const handleUpdateUser = async () => {
    setLoadingEmail(true);
    try {
      if (emailEdit.trim() === '') {
        setEmailEdit(email);
      } else if (email !== emailEdit) {
        const res = await handleUserUpdate(uid, { email: emailEdit });
        await handleReauthWithCustomToken(res.data as string);
        setLoadingEmail(false);
        showSnackbar(t('email_updated'), 'success');
      }
      if (setOpenEmailEdit) {
        setOpenEmailEdit(false);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    } finally {
      setLoadingEmail(false);
    }
  };

  const handleClose = async () => {
    setEmailEdit(email);
    if (setOpenEmailEdit) {
      setOpenEmailEdit(false);
    }
  };

  return (
    <StyledBackgroundContainer>
      <StyledInfoContainer>
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>
        <Box>
          {items.map(({ label, content, type }, index) => (
            <StyledRowWithBorder key={index}>
              <StyledRow>
                <Typography color="primary.light" fontWeight={500}>
                  {label}
                </Typography>
                {!(type && openEmailEdit) && (
                  <StyledIconContainer>{content}</StyledIconContainer>
                )}
              </StyledRow>
              {type && !emailVerified && !openEmailEdit && (
                <Box display="flex" flexDirection="column" gap="5px">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
                    onChange={setToken}
                  />
                  <HypeButton
                    color="success"
                    fontWeight="500"
                    id="resend_button"
                    onClick={() => handleVerify()}
                  >
                    {tProfile('resend_Verification')}
                  </HypeButton>
                </Box>
              )}
              {openEmailEdit && type && setOpenEmailEdit && (
                <StyledRow>
                  <HypeInput
                    backgroundcolor="#1C2147"
                    value={emailEdit}
                    onChange={(e) => setEmailEdit(e.target.value)}
                  />
                  <Box display="flex" gap="10px" justifyContent="center">
                    <HypeButton
                      color="success"
                      width="48px"
                      height="48px"
                      variant="contained"
                      loading={loadingEmail}
                      startIcon={!loadingEmail &&
                        <Check
                          size="24px"
                          onClick={handleUpdateUser}
                        />
                      }
                    />
                    <HypeButton
                      width="48px"
                      height="48px"
                      variant="contained"
                      backgroundcolor="#FF8D8D33"
                      textcolor="#FF8D8D"
                      startIcon={<Close size="24px" />}
                      onClick={handleClose}
                    />
                  </Box>
                </StyledRow>
              )}
            </StyledRowWithBorder>
          ))}
        </Box>
      </StyledInfoContainer>
    </StyledBackgroundContainer>
  );
};

export default SettingsSection;

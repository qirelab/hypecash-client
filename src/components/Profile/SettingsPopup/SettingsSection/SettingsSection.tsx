import React, { useState } from 'react';
import { Box, Snackbar, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { Check, Close } from '@/icons';
import { handleUserUpdate, handleVerifyEmail } from '@/api/user';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import {
  SettingsProps, StyledBackgroundContainer,
  StyledIconContainer, StyledInfoContainer, StyledRow,
  StyledRowWithBorder,
} from './SettingsSection.styles';

const SettingsSection: React.FC<SettingsProps> = ({ title, items, openEmailEdit, setOpenEmailEdit }) => {
  const t = useTranslations('profile_settings');
  const { user, set } = useAuthStore();
  const [alertOpen, setAlertOpen] = useState(false);
  const { uid, emailVerified, email } = user!;

  const [emailEdit, setEmailEdit] = useState(email);


  const handleVerify = () => {
    handleVerifyEmail().then(() => {
      setAlertOpen(true);
    });
  };

  const handleUpdateUser = () => {
    if (email != emailEdit) {
      handleUserUpdate(uid, { email: emailEdit })
        .then(async () => {
          set({ user: null });
        });
    }
    else {
      return;
    }
  };

  return (
    <StyledBackgroundContainer>
      <StyledInfoContainer>
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>
        <Box>
          {items.map(({ label, content }, index) => (
            <StyledRowWithBorder key={index}>
              <StyledRow>
                <Typography color="primary.light" fontWeight={500}>
                  {label}
                </Typography>
                {!(label === 'Email' && openEmailEdit) && (
                  <StyledIconContainer>{content}</StyledIconContainer>
                )}
              </StyledRow>
              {label === 'Email' && !emailVerified && !openEmailEdit && (
                <HypeButton
                  color="success"
                  fontweight="500"
                  id="resend_button"
                  onClick={() => handleVerify()}
                >
                  {t('resend_Verification')}
                </HypeButton>
              )}
              {openEmailEdit && label === 'Email' && setOpenEmailEdit && (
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
                      startIcon={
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
                      onClick={() => setOpenEmailEdit(false)}
                    />
                  </Box>
                </StyledRow>
              )}
            </StyledRowWithBorder>
          ))}
        </Box>
      </StyledInfoContainer>
      <Snackbar
        open={alertOpen}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        onClose={() => setAlertOpen(false)}
      >
        <HypeAlert severity="success" width="470px" onClose={() => setAlertOpen(false)}>
          {t('verification_email')}
        </HypeAlert>
      </Snackbar>
    </StyledBackgroundContainer>
  );
};

export default SettingsSection;

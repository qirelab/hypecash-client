import React, { useState } from 'react';
import { Box, Snackbar, Typography } from '@mui/material';
import {
  SettingsProps, StyledBackgroundContainer,
  StyledIconContainer, StyledInfoContainer, StyledRow,
  StyledRowWithBorder,
} from './SettingsSection.styles';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { ArrowRight, Check, CheckSuccess, Close, SealCheck } from '@/icons';
import { handleVerifyEmail } from '@/api/user';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';

const SettingsSection: React.FC<SettingsProps> = ({ title, items, openEmailEdit, setOpenEmailEdit }) => {
  const { user } = useAuthStore();
  const [alertOpen, setAlertOpen] = useState(false);
  const { emailVerified, email } = user!;
  const handleVerify = () => {
    handleVerifyEmail().then(() => {
      setAlertOpen(true);
    });
  }
  return (
    <StyledBackgroundContainer>
      <StyledInfoContainer>
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>
        <Box>
          {items.map(({ label, content }, index) => (
            <StyledRowWithBorder key={index}>
              <StyledRow >
                <Typography color="primary.light" fontWeight={500}>
                  {label}
                </Typography>
                {!(label === 'Email' && openEmailEdit) && (
                  <StyledIconContainer>{content}</StyledIconContainer>
                )}
              </StyledRow>
              {label === 'Email' && !emailVerified && !openEmailEdit && (
                <HypeButton color='success' fontweight='500' id='resend_button'>Resend Verification Email</HypeButton>
              )}
              {openEmailEdit && label === 'Email' && setOpenEmailEdit && (
                <StyledRow>
                  <HypeInput backgroundcolor='#1C2147' value={email} />
                  <Box display='flex' gap='10px' justifyContent='center'>
                    <HypeButton
                      color="success"
                      width="48px"
                      height="48px"
                      variant="contained"
                      startIcon={<Check size="24px" />}
                    />
                    <HypeButton
                      width="48px"
                      height="48px"
                      variant="contained"
                      backgroundcolor='#FF8D8D33'
                      textcolor='#FF8D8D'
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
      >
        <HypeAlert severity="success" width='470px'>
          Email verified successfully!
        </HypeAlert>
      </Snackbar>
    </StyledBackgroundContainer>
  );
};

export default SettingsSection;

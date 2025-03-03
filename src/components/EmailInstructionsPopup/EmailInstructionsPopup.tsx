'use client';

import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Message } from '@/icons';
import HypeBorderIcon from '@/components/Common/HypeBorderIcon/HypeBorderIcon';
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import {
  EmailInstructionsPopupProps,
  StyledResendTypographyPopup,
  StyledTypographyPopup,
} from './EmailInstructionsPopup.styles';

const EmailInstructionsPopup: React.FC<EmailInstructionsPopupProps> = ({ email }) => {
  const t = useTranslations('email_instructions');

  const {
    error, handleResetPassword, setEmail,
  } = useAuthLogic();

  useEffect(() => {
    setEmail(email);
  }, [email, setEmail]); 

  useEffect(() => {
    if (error) {
      showSnackbar(error, 'error');
    }
  }, [error]);

  const handleResendClick = async () => {
    await handleResetPassword();
    showSnackbar(t('email_instruction_sent'), 'success');
  };

  return (
    <Box
      width="480px"
      height="285px"
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
      gap="15px"
      padding="0 40px"
    >
      <Box display="flex" alignItems="center" justifyContent="center">
        <HypeBorderIcon icon={<Message fill="#91FF4D" />} />
      </Box>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        gap="5px"
      >
        <Typography
          component="h1"
          textTransform="uppercase"
          fontWeight={900}
          fontSize={24}
        >
          {t('email_instruction_sent')}
        </Typography>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
          gap="20px"
        >
          <Typography
            textAlign="center"
            fontWeight={500}
            fontSize={16}
            color="#A7B1F4"
          >
            {t('please_follow_the_reset_instruction')}
          </Typography>
          <StyledTypographyPopup>
            {email}
          </StyledTypographyPopup>
          <StyledTypographyPopup>
            {t('didnt_receive_an_email')} {' '}
            <StyledResendTypographyPopup
              component="span"
              onClick={handleResendClick}
            >
              {t('resend_instructions')}
            </StyledResendTypographyPopup>
          </StyledTypographyPopup>
        </Box>
      </Box>
    </Box>
  );
};

export default EmailInstructionsPopup;
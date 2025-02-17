import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { ContainedCopy, ContainedEdit, FacebookLogo, MailLogo, TelegramLogo, WhatsappLogo, XLogo } from '@/icons';
import { useAuthStore } from '@/hooks/use-auth-store';
import { StyledButton, StyledButtonWithRadius, StyledContainer, StyledSection } from './ReferralLinkSection.styles';

const ReferralLinkSection: React.FC = () => {
  const t = useTranslations();
  const { user } = useAuthStore();

  return (
    <StyledContainer>
      <StyledSection>
        <Typography variant="h6" fontWeight={700}>{t('your_referral_link')}</Typography>
        <Box display="flex" gap="10px">
          <HypeInput value={user?.referralLink} backgroundcolor="#1C2147" fullWidth disabled />
          <StyledButton variant="contained" startIcon={<ContainedEdit />} />
          <StyledButton variant="contained" startIcon={<ContainedCopy />} />
        </Box>
      </StyledSection>
      <StyledSection alignItems="self-end">
        <Typography variant="h6" fontWeight={700}>{t('share_your_referral_link')}</Typography>
        <Box display="flex" gap="10px">
          <StyledButtonWithRadius variant="contained" hovercolor="#ec4b40" startIcon={<MailLogo />} />
          <StyledButtonWithRadius variant="contained" hovercolor="#2B65FB" startIcon={<FacebookLogo />} />
          <StyledButtonWithRadius variant="contained" hovercolor="#1bd741" startIcon={<WhatsappLogo />} />
          <StyledButtonWithRadius variant="contained" hovercolor="#1da1f2" startIcon={<XLogo />} />
          <StyledButtonWithRadius variant="contained" hovercolor="#00aef0" startIcon={<TelegramLogo />} />
        </Box>
      </StyledSection>
    </StyledContainer>
  );
};

export default ReferralLinkSection;

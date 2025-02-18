import { Box, Snackbar, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AxiosError } from 'axios';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { Check, Close, ContainedCopy, ContainedEdit } from '@/icons';
import { useAuthStore } from '@/hooks/use-auth-store';
import { handleUserUpdate } from '@/api/user';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import socialButtonsData from '@/store/static/socialButtons.json';
import Icon from '@/components/Common/Icon/Icon';
import {
  StyledButton, StyledButtonWithBg, StyledButtonWithRadius,
  StyledContainer, StyledSection,
} from './ReferralLinkSection.styles';

const ReferralLinkSection: React.FC = () => {
  const t = useTranslations();
  const { user, set } = useAuthStore();
  const { uid, referralLink } = user!;
  const [openEdit, setOpenEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alertOpen, setAlertOpen] = useState({
    message: '',
    error: false,
  });
  const referralLinkParts = referralLink.split('/r/');
  const [newReferralLink, setNewReferralLink] = useState(referralLinkParts[1]);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(referralLink);
    setAlertOpen({ message: `${t('copied')} ${referralLink}`, error: false });
  };
  const handleClose = async () => {
    setOpenEdit(false);
    setNewReferralLink(referralLinkParts[1]);
  };

  const handleEdit = async () => {
    if (newReferralLink === '' && !/^[a-zA-Z0-9]+$/.test(newReferralLink)) {
      setAlertOpen({ message: t('incorrect_value'), error: true });
    } else if (referralLinkParts[1] !== newReferralLink) {
      setLoading(true);
      handleUserUpdate(uid, { referralLink: referralLinkParts[0] + '/r/' + newReferralLink })
        .then(({ data }) => {
          set({
            user: {
              ...user,
              ...data,
            },
          });
          setOpenEdit(false);
          setAlertOpen({ message: t('success'), error: false });
        }).catch((error: AxiosError<{ message: string }>) => {
          if (error.response?.status === 400) {
            setAlertOpen({ message: error.response.data.message, error: true });
          }
        }).finally(() => setLoading(false));
    } else {
      setOpenEdit(false);
    }
  };

  const openSocialMediaShare = (platform: string) => {
    let url = '';
    const title = 'HypeCash';
    const description = `${t('referral.i_earning_money')} ${referralLink}. ${t('referral.if_you_sign')}`;
    const metaData = {
      title: encodeURIComponent(title),
      description: encodeURIComponent(description),
      url: encodeURIComponent(referralLink),
    };
    switch (platform) {
      case 'whatsapp':
        url = `https://wa.me/?text=${metaData.description}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${metaData.url}&quote=${metaData.description}`;
        break;
      case 'telegram':
        url = `https://t.me/share/url?url=${metaData.url}&text=${metaData.description}`;
        break;
      case 'email':
        url = `mailto:?subject=${metaData.title}&body=${metaData.description}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${metaData.url}&text=${metaData.description}`;
        break;
      default:
        return;
    }
    window.open(url, '_blank');
  };

  return (
    <StyledContainer>
      <StyledSection>
        <Typography variant="h6" fontWeight={700}>{t('your_referral_link')}</Typography>
        <Box display="flex" gap="10px" alignItems="center">
          {openEdit && <Typography fontWeight={500}>{referralLinkParts[0] + '/r/'}</Typography>}
          <HypeInput
            value={openEdit ? newReferralLink : referralLink}
            backgroundcolor="#1C2147"
            fullWidth
            disabled={!openEdit}
            onChange={(e) => setNewReferralLink(e.target.value)}
          />
          {openEdit ?
            (
              <>
                <StyledButton
                  variant="contained"
                  color="success"
                  startIcon={<Check size="24px" />}
                  onClick={handleEdit}
                  isLoading={loading}
                />
                <StyledButton
                  variant="contained"
                  color="error"
                  startIcon={<Close size="24px" />}
                  onClick={handleClose}
                />
              </>
            )
            : (<StyledButtonWithBg
              variant="contained"
              startIcon={<ContainedEdit />}
              onClick={() => setOpenEdit(true)}
            />)
          }
          <StyledButtonWithBg
            variant="contained"
            startIcon={<ContainedCopy />}
            onClick={handleCopy}
          />
        </Box>
      </StyledSection>
      <StyledSection alignItems="self-end">
        <Typography variant="h6" fontWeight={700}>{t('share_your_referral_link')}</Typography>
        <Box display="flex" gap="10px">
          {socialButtonsData.map(({ platform, hoverColor, icon }) => (
            <StyledButtonWithRadius
              key={platform}
              variant="contained"
              hovercolor={hoverColor}
              startIcon={<Icon name={icon} size="24px" />}
              onClick={() => openSocialMediaShare(platform)}
            />
          ))}
        </Box>
      </StyledSection>
      <Snackbar
        open={!!alertOpen.message}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        onClose={() => setAlertOpen(prev => ({ ...prev, message: '' }))}
      >
        <HypeAlert
          severity={alertOpen.error ? 'error' : 'success'}
          width="470px"
          onClose={() => setAlertOpen(prev => ({ ...prev, message: '' }))}
        >
          {alertOpen.message}
        </HypeAlert>
      </Snackbar>
    </StyledContainer>
  );
};

export default ReferralLinkSection;

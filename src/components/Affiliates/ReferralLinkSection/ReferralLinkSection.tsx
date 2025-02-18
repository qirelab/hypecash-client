import { Box, Snackbar, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { Check, Close, ContainedCopy, ContainedEdit, FacebookLogo, MailLogo, TelegramLogo, WhatsappLogo, XLogo } from '@/icons';
import { useAuthStore } from '@/hooks/use-auth-store';
import { StyledButton, StyledButtonWithBg, StyledButtonWithRadius, StyledContainer, StyledSection } from './ReferralLinkSection.styles';
import { handleUserUpdate } from '@/api/user';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import { AxiosError } from 'axios';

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
  const referralLinkParts = referralLink.split("/r/");
  const [newReferralLink, setNewReferralLink] = useState(referralLinkParts[1]);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(referralLink);
  };
  const handleClose = async () => {
    setOpenEdit(false);
    setNewReferralLink(referralLinkParts[1]);
  };
  const handleEdit = async () => {
    if (newReferralLink === '' && !/^[a-zA-Z0-9]+$/.test(newReferralLink)) {
      setAlertOpen({ message: "Incorrect value", error: true });
    } else if (referralLinkParts[1] !== newReferralLink) {
      setLoading(true);
      handleUserUpdate(uid, { referralLink: referralLinkParts[0] + "/r/" + newReferralLink })
        .then(({ data }) => {
          set({
            user: {
              ...user,
              ...data,
            },
          });
          setOpenEdit(false);
          setAlertOpen({ message: "Success", error: false });
        }).catch((error: AxiosError<{ message: string }>) => {
          if (error.response?.status === 400) {
            setAlertOpen({ message: error.response.data.message, error: true });
          }
        }).finally(() => setLoading(false));
    } else {
      setOpenEdit(false);
    }
  };
  const title = "qwewqe";
  const description = "qweqwew";
  const image = "https://images.wallpaperscraft.com/image/single/lake_mountain_tree_36589_2650x1600.jpg";
  const openSocialMediaShare = (platform: string) => {
    let url = '';
    const metaData = {
      title: encodeURIComponent(title),
      description: encodeURIComponent(description),
      image: encodeURIComponent(image),
      url: encodeURIComponent(referralLink),
    };

    switch (platform) {
      case 'whatsapp':
        url = `https://wa.me/?text=${metaData.title} ${metaData.description} ${metaData.url}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${metaData.url}&quote=${metaData.title}`;
        break;
      case 'telegram':
        url = `https://t.me/share/url?url=${metaData.url}&text=${metaData.title} - ${metaData.description}`;
        break;
      case 'email':
        url = `mailto:?subject=${metaData.title}&body=${metaData.description} ${metaData.url}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${metaData.url}&text=${metaData.title} - ${metaData.description}`;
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
          {openEdit && <Typography fontWeight={500}>{referralLinkParts[0] + "/r/"}</Typography>}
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
                  color='success'
                  startIcon={<Check size="24px" />}
                  onClick={handleEdit}
                  isLoading={loading}
                />
                <StyledButton
                  variant="contained"
                  color='error'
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
          <StyledButtonWithRadius variant="contained" hovercolor="#ec4b40" startIcon={<MailLogo />} />
          <StyledButtonWithRadius variant="contained" hovercolor="#2B65FB" startIcon={<FacebookLogo />} />
          <StyledButtonWithRadius variant="contained" hovercolor="#1bd741" startIcon={<WhatsappLogo />} />
          <StyledButtonWithRadius variant="contained" hovercolor="#1da1f2" startIcon={<XLogo />} onClick={() => openSocialMediaShare('twitter')} />
          <StyledButtonWithRadius variant="contained" hovercolor="#00aef0" startIcon={<TelegramLogo />} onClick={() => openSocialMediaShare('telegram')} />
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

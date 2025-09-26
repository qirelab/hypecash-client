import { Box, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AxiosError } from 'axios';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { Check, Close, ContainedCopy, ContainedEdit, ShareNetwork } from '@/icons';
import { useAuthStore } from '@/hooks/use-auth-store';
import { handleUserUpdate } from '@/api/user';
import socialButtonsData from '@/store/static/socialButtons.json';
import Icon from '@/components/Common/Icon/Icon';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeTooltip from '@/components/Common/HypeTooltip/HypeTooltip';
import { User } from '@/configs/api-contracts';
import {
  StyledButton, StyledButtonContainer, StyledButtonWithBg, StyledButtonWithRadius,
  StyledContainer, StyledEditButtonContainer, StyledEditContainer, StyledSection,
  StyledShareButton,
} from './ReferralLinkSection.styles';

const ReferralLinkBlock: React.FC = () => {
  const t = useTranslations();
  const { user, set } = useAuthStore();
  const isMobile = useMediaQuery('(width <= 1024px)');
  const { uid, referralLink } = user!;
  const [openEdit, setOpenEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const [newReferralLink, setNewReferralLink] = useState(referralLink);
  const AllReferralLink = `${baseUrl}?r=${referralLink}`;
  const handleCopy = async () => {
    await navigator.clipboard.writeText(AllReferralLink);
    showSnackbar(`${t('copied')} ${AllReferralLink}`, 'success');
  };
  const handleClose = async () => {
    setOpenEdit(false);
    setNewReferralLink(referralLink);
  };

  const handleEdit = async () => {
    if (newReferralLink === '' || !/^[a-zA-Z0-9]+$/.test(newReferralLink)) {
      showSnackbar(t('incorrect_value'), 'error');
      return;
    }
    if (referralLink !== newReferralLink) {
      try {
        setLoading(true);
        const { data } = await handleUserUpdate(uid, { referralLink: `${baseUrl}?r=${newReferralLink}` });
        set({
          user: {
            ...user,
            ...data as User,
          },
        });
        setOpenEdit(false);
        showSnackbar(t('success'), 'success');
      } catch (error) {
        if (error instanceof AxiosError) {
          showSnackbar(error.response?.data?.message || error.message, 'error');
        }
      } finally {
        setLoading(false);
      }
    } else {
      setOpenEdit(false);
    }
  };


  const openSocialMediaShare = (platform: string) => {
    let url = '';
    const title = 'HypeCash';
    const description = `${t('referral.i_earning_money', { referralLink: AllReferralLink })} ${t('referral.if_you_sign')}`;
    const metaData = {
      title: encodeURIComponent(title),
      description: encodeURIComponent(description),
      url: encodeURIComponent(AllReferralLink),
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

  const handleMobileShare = async () => {
    const title = 'HypeCash';
    const text = `${t('referral.i_earning_money', { referralLink: AllReferralLink })} ${t('referral.if_you_sign')}`;
    if (navigator.share) {
      await navigator.share({
        title,
        text,
        url: AllReferralLink,
      });
    } else {
      await handleCopy();
    }
  };

  return (
    <StyledContainer>
      <StyledSection>
        <Typography variant="h6" fontWeight={700}>{t('your_referral_link')}</Typography>
        <StyledEditContainer>
          <Box display="flex" gap="10px" alignItems="center" width="100%">
            {openEdit &&
              <HypeTooltip variant="light" title={`${baseUrl}?r=`}>
                <Typography
                  fontWeight={500}
                  maxWidth="150px"
                  overflow="hidden"
                  whiteSpace="nowrap"
                  textOverflow="ellipsis"
                >
                  {`${baseUrl}?r=`}
                </Typography>
              </HypeTooltip>
            }
            <HypeInput
              value={openEdit ? newReferralLink : `${baseUrl}?r=${referralLink}`}
              backgroundcolor="#1C2147"
              fullWidth
              disabled={!openEdit}
              onChange={(e) => setNewReferralLink(e.target.value)}
            />
            {openEdit && (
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
                  backgroundcolor="#FF8D8D33"
                  startIcon={<Close size="24px" />}
                  onClick={handleClose}
                />
              </>
            )}
          </Box>
          <StyledEditButtonContainer>
            {(!openEdit || isMobile) && (
              <StyledButtonWithBg
                variant="contained"
                startIcon={<ContainedEdit />}
                onClick={() => setOpenEdit(true)}
              />
            )}
            <StyledButtonWithBg
              variant="contained"
              startIcon={<ContainedCopy />}
              onClick={handleCopy}
              fontSize="16px"
              fontWeight="500"
            >
              {isMobile && t('copy')}
            </StyledButtonWithBg>
          </StyledEditButtonContainer>
        </StyledEditContainer>
      </StyledSection>
      <StyledSection alignItems="self-end">
        <Typography variant="h6" fontWeight={700}>{t('share_your_referral_link')}</Typography>
        {isMobile ?
          <StyledShareButton
            variant="contained"
            startIcon={<ShareNetwork />}
            fontSize="16px"
            fontWeight="500"
            onClick={handleMobileShare}>
            {t('share_referral_link')}
          </StyledShareButton> :
          <StyledButtonContainer>
            {socialButtonsData.map(({ platform, hoverColor, icon }) => (
              <StyledButtonWithRadius
                key={platform}
                variant="contained"
                hovercolor={hoverColor}
                startIcon={<Icon name={icon} size="24px" />}
                onClick={() => openSocialMediaShare(platform)}
              />
            ))}
          </StyledButtonContainer>}
      </StyledSection>
    </StyledContainer>
  );
};

export default ReferralLinkBlock;

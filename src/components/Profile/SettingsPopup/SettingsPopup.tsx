import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AxiosError } from 'axios';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { ArrowRight, Check, Close, Copy, PencilSimpleLine, SealCheck, Warning } from '@/icons';
import HypeRadio from '@/components/Common/HypeRadioButton/HypeRadio';
import HypeSwitch from '@/components/Common/HypeSwitch/HypeSwitch';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { useAuthStore } from '@/hooks/use-auth-store';
import { handleUserUpdate } from '@/api/user';
import countries from '@/store/static/countries.json';
import { User, UserSettings } from '@/configs/api-contracts';
import LocalStorageSDK from '@/store/storage/storage';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { openModal } from '@/store/slice/modal';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import ActionsAccountPopup from '../ActionsAccountPopup/ActionsAccountPopup';
import {
  StyledBackgroundContainer, StyledButton, StyledContainer,
  StyledFlagContainer,
  StyledIconContainer, StyledInfoContainer,
  StyledTypography,
} from './SettingsPopup.styles';
import SettingsSection from './SettingsSection/SettingsSection';
import { SettingsItem } from './SettingsSection/SettingsSection.styles';

const SettingsPopup: React.FC = () => {
  const t = useTranslations();
  const tSettings = useTranslations('profile_settings');
  const { user, set } = useAuthStore();
  const dispatch = useDispatch();
  const [openEmailEdit, setOpenEmailEdit] = useState(false);
  const [openNameEdit, setOpenNameEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const {
    name, email, uid, private: privateAccount, promoEmailsOn,
    signUpCountryCode, avatarUrl, createdAt, emailVerified,
    statistic: {
      earnings: {
        referral,
      },
    },
  } = user!;

  const [nameEdit, setNameEdit] = useState(name);
  const [isPrivate, setIsPrivate] = useState(privateAccount);
  const [isPromoEmailsOn, setIsPromoEmailsOn] = useState(promoEmailsOn);
  const [settingsData, setSettingsData] = useState<UserSettings>({
    showUSD: false,
    liveStats: false,
  });
  useEffect(() => {
    LocalStorageSDK.init(uid);
    const savedSettings = LocalStorageSDK.get(uid);
    if (savedSettings) {
      setSettingsData(savedSettings as UserSettings);
    }
  }, []);
  const saveSettings = (newSettings: UserSettings) => {
    LocalStorageSDK.set(uid, newSettings);
    setSettingsData(newSettings);
  };
  const handleShowUSDChange = useCallback(({ target: { checked } }: React.ChangeEvent<HTMLInputElement>) => {
    const updatedSettings = { ...settingsData, showUSD: checked };
    saveSettings(updatedSettings);
  }, [settingsData, saveSettings]);
  const handleliveStatsChange = useCallback(({ target: { checked } }: React.ChangeEvent<HTMLInputElement>) => {
    const updatedSettings = { ...settingsData, liveStats: checked };
    saveSettings(updatedSettings);
  }, [settingsData, saveSettings]);
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(uid);
  }, [uid]);

  const handleUpdateUser = async (updateData: Partial<User>) => {
    try {
      const { data } = await handleUserUpdate(uid, updateData);
      set({
        user: {
          ...user,
          ...data as User,
        },
      });
    }
    catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    }
  };

  const handleUpdate = async () => {
    setLoading(true);
    if (nameEdit.trim() === '') {
      setNameEdit(name);
    } else {
      if (name !== nameEdit) {
        await handleUpdateUser({ name: nameEdit });
      }
      showSnackbar(tSettings('username_changed'), 'success');
    }
    setLoading(false);
    setOpenNameEdit(false);
  };

  const handleClose = async () => {
    setNameEdit(name);
    setOpenNameEdit(false);
  };

  const handleToggle = async (value: boolean) => {
    setIsPrivate(value);
    await handleUpdateUser({ private: value });
    showSnackbar(`${tSettings('your_profile_visibility')} ${tSettings(value ? 'public' : 'private')}`, 'success');
  };

  const handlepromoOffersChange = async (value: boolean) => {
    setIsPromoEmailsOn(value);
    await handleUpdateUser({ promoEmailsOn: value });
    showSnackbar(`${tSettings('promotional_emails')} ${tSettings(value ? 'enabled' : 'disabled')}`, 'success');
  };

  const settingsItems: SettingsItem[] = useMemo(() => [
    {
      label: t('profile'),
      content: (
        <Box display="flex" gap="30px">
          <Box display="flex" alignItems="center" gap="10px">
            <Typography fontWeight={700}>{tSettings('public')}</Typography>
            <HypeRadio
              checked={!isPrivate}
              onClick={() => handleToggle(false)}
            />
          </Box>
          <Box display="flex" alignItems="center" gap="10px">
            <Typography fontWeight={700}>{tSettings('private')}</Typography>
            <HypeRadio
              checked={isPrivate}
              onClick={() => handleToggle(true)}
            />
          </Box>
        </Box>
      ),
    },
    {
      label: tSettings('show_USD'),
      content: <HypeSwitch checked={settingsData.showUSD} onChange={handleShowUSDChange} />,
    },
    {
      label: tSettings('live_stats'),
      content: <HypeSwitch checked={settingsData.liveStats} onChange={handleliveStatsChange} />,
    },
    {
      label: 'Email',
      type: 'email',
      content: (
        <>
          <Typography fontWeight={700}>{email}</Typography>
          {emailVerified ? (
            <SealCheck size="20px" fill="#91FF4D" />
          ) : (
            <>
              <>
                <Warning fill="#EFC045" />
                <HypeButton startIcon={<PencilSimpleLine size="20px" fill="#91FF4D" />} onClick={() => setOpenEmailEdit(true)} />
              </>
            </>
          )}
        </>
      ),
    },
    {
      label: tSettings('receive_promotional_offers'),
      content: <HypeSwitch checked={isPromoEmailsOn} onChange={(event) => handlepromoOffersChange(event.target.checked)} />,
    },
  ], [isPrivate, email, emailVerified, settingsData, openEmailEdit, handleToggle]);
  const informationItems: SettingsItem[] = useMemo(() => [
    {
      label: 'Hypecash ID',
      content: (
        <StyledIconContainer>
          <Typography fontWeight={700}>{uid}</Typography>
          <HypeButton startIcon={<Copy size="20px" fill="#91FF4D" />} onClick={handleCopy} />
        </StyledIconContainer>
      ),
    },
    {
      label: tSettings('referrer'),
      content: <Typography fontWeight={700}>-</Typography>, //TODO: Data should be replaced after the referral system is developed
    },
    {
      label: tSettings('referral_earnings'),
      content: <Typography fontWeight={700}>{referral} coins</Typography>,
    },
    {
      label: tSettings('date_joined'),
      content: (
        <Typography fontWeight={700}>
          {new Date(createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </Typography>
      ),
    },
  ], [settingsData, referral, createdAt]);

  return (
    <StyledContainer>
      <Box display="flex" gap="20px" alignItems="center">
        <HypeAvatar size="80px" src={avatarUrl} />
        <Box display="flex" flexDirection="column" gap="10px" overflow="hidden">
          {openNameEdit ? (
            <Box display="flex" gap="10px" justifyContent="center">
              <HypeInput
                backgroundcolor="#1C2147"
                value={nameEdit}
                onChange={(e) => setNameEdit(e.target.value)}
              />
              <HypeButton
                color="success"
                width="48px"
                height="48px"
                variant="contained"
                startIcon={
                  <Check
                    size="24px"
                    onClick={handleUpdate}
                  />}
                isLoading={loading}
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
          ) : (
            <StyledIconContainer>
              <Box height="48px" display="flex" alignItems="center">
                <StyledTypography variant="h5" fontWeight={700}>{name}</StyledTypography>
              </Box>
              <HypeButton
                startIcon={<PencilSimpleLine size="24px" fill="#91FF4D" onClick={() => setOpenNameEdit(true)} />}
              />
            </StyledIconContainer>
          )}
          <StyledIconContainer>
            <StyledFlagContainer countryCode={signUpCountryCode.toLocaleLowerCase()} />
            <Typography fontWeight={700}>{countries[signUpCountryCode as keyof typeof countries]}</Typography>
          </StyledIconContainer>
        </Box>
      </Box>
      <Box display="flex" gap="20px">
        <SettingsSection title={t('information')} items={informationItems} />
        <SettingsSection
          title={t('settings')}
          items={settingsItems}
          openEmailEdit={openEmailEdit}
          setOpenEmailEdit={setOpenEmailEdit}
        />
      </Box>
      <StyledBackgroundContainer>
        <StyledInfoContainer>
          <Box display="flex" flexDirection="column" gap="10px">
            <Typography variant="h6" fontWeight={700}>
              {tSettings('refer_friends')}
            </Typography>
            <Typography color="primary.light" fontWeight={500}>
              {tSettings('refer_your_friends')}
            </Typography>
          </Box>
          <HypeButton
            color="success"
            width="48px"
            height="48px"
            variant="contained"
            startIcon={<ArrowRight size="24px" />}
          />
        </StyledInfoContainer>
      </StyledBackgroundContainer>
      <Box display="flex" flexDirection="column" gap="10px" alignItems="center">
        <StyledButton
          textcolor="#EFC045"
          onClick={() => dispatch(openModal({ content: <ActionsAccountPopup type="logout" />, id: 'logout_popup' }))}
        >
          {t('logout')}
        </StyledButton>
        <StyledButton
          textcolor="#FF8D8D"
          onClick={() => dispatch(openModal({ content: <ActionsAccountPopup type="delete" />, id: 'delete_popup' }))}
        >
          {t('delete_account')}
        </StyledButton>
      </Box>
    </StyledContainer>
  );
};

export default SettingsPopup;

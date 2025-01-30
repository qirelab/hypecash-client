import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import Icon from '@/components/Common/Icon/Icon';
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
import ActionsAccountPopup from '../ActionsAccountPopup/ActionsAccountPopup';
import {
  StyledBackgroundContainer, StyledContainer,
  StyledIconContainer, StyledInfoContainer,
} from './SettingsPopup.styles';
import SettingsSection from './SettingsSection/SettingsSection';
import { SettingsItem } from './SettingsSection/SettingsSection.styles';


const SettingsPopup: React.FC = () => {
  const t = useTranslations();
  const { user, set } = useAuthStore();
  const dispatch = useDispatch();
  const [openEmailEdit, setOpenEmailEdit] = useState(false);
  const [openNameEdit, setOpenNameEdit] = useState(false);
  const {
    name, email, uid, private: privateAccount,
    signUpCountryCode, avatarUrl, createdAt, emailVerified,
    statistic: {
      earnings: {
        referral,
      },
    },
  } = user!;

  const [nameEdit, setNameEdit] = useState(name);
  const [isPrivate, setIsPrivate] = useState(privateAccount);
  const country = countries.find((country) => country.code === signUpCountryCode);
  const [settingsData, setSettingsData] = useState<UserSettings>({
    showUSD: false,
    liveStats: false,
    promoOffers: false,
  });
  useEffect(() => {
    const savedSettings = LocalStorageSDK.get('userSettings');
    if (savedSettings) {
      setSettingsData(savedSettings as UserSettings);
    }
  }, []);
  const saveSettings = (newSettings: UserSettings) => {
    LocalStorageSDK.set('userSettings', newSettings);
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
  const handlepromoOffersChange = useCallback(({ target: { checked } }: React.ChangeEvent<HTMLInputElement>) => {
    const updatedSettings = { ...settingsData, promoOffers: checked };
    saveSettings(updatedSettings);
  }, [settingsData, saveSettings]);
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(uid);
  }, [uid]);

  const handleUpdateUser = (updateData: Partial<User>) => {
    handleUserUpdate(uid, updateData)
      .then(({ data }) => {
        set({
          user: {
            ...user,
            ...data,
          },
        });
        if (updateData.name) {
          setOpenNameEdit(false);
        }
      });
  };

  const handleUpdate = () => {
    if (name !== nameEdit) {
      handleUpdateUser({ name: nameEdit });
    }
  };

  const handleToggle = (value: boolean) => {
    setIsPrivate(value);
    handleUpdateUser({ private: value });
  };

  const settingsItems: SettingsItem[] = useMemo(() => [
    {
      label: t('profile'),
      content: (
        <Box display="flex" gap="30px">
          <Box display="flex" alignItems="center" gap="10px">
            <Typography fontWeight={700}>{t('profile_settings.public')}</Typography>
            <HypeRadio
              checked={!isPrivate}
              onClick={() => handleToggle(false)}
            />
          </Box>
          <Box display="flex" alignItems="center" gap="10px">
            <Typography fontWeight={700}>{t('profile_settings.private')}</Typography>
            <HypeRadio
              checked={isPrivate}
              onClick={() => handleToggle(true)}
            />
          </Box>
        </Box>
      ),
    },
    {
      label: t('profile_settings.show_USD'),
      content: <HypeSwitch checked={settingsData.showUSD} onChange={handleShowUSDChange} />,
    },
    {
      label: t('profile_settings.live_stats'),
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
      label: t('profile_settings.receive_promotional_offers'),
      content: <HypeSwitch checked={settingsData.promoOffers} onChange={handlepromoOffersChange} />,
    },
  ], [isPrivate, email, emailVerified, settingsData, openEmailEdit, handleToggle]);
  const informationItems: SettingsItem[] = useMemo(() => [
    {
      label: 'Freecash ID',
      content: (
        <StyledIconContainer>
          <Typography fontWeight={700}>{uid}</Typography>
          <HypeButton startIcon={<Copy size="20px" fill="#91FF4D" />} onClick={handleCopy} />
        </StyledIconContainer>
      ),
    },
    {
      label: t('profile_settings.referrer'),
      content: <Typography fontWeight={700}>-</Typography>, //TODO: Data should be replaced after the referral system is developed
    },
    {
      label: t('profile_settings.referral_earnings'),
      content: <Typography fontWeight={700}>{referral} coins</Typography>,
    },
    {
      label: t('profile_settings.date_joined'),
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
        <Box display="flex" flexDirection="column" gap="10px">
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
              />
              <HypeButton
                width="48px"
                height="48px"
                variant="contained"
                backgroundcolor="#FF8D8D33"
                textcolor="#FF8D8D"
                startIcon={<Close size="24px" />}
                onClick={() => setOpenNameEdit(false)}
              />
            </Box>
          ) : (
            <StyledIconContainer>
              <Typography variant="h5" fontWeight={700}>{name}</Typography>
              <HypeButton
                startIcon={<PencilSimpleLine size="24px" fill="#91FF4D" onClick={() => setOpenNameEdit(true)} />}
              />
            </StyledIconContainer>
          )}
          <StyledIconContainer>
            {country && (
              <>
                <Icon name={country.icon} size="20px" />
                <Typography fontWeight={700}>{country.label}</Typography>
              </>
            )}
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
              {t('profile_settings.refer_friends')}
            </Typography>
            <Typography color="primary.light" fontWeight={500}>
              {t('profile_settings.refer_your_friends')}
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
      <HypeButton
        textcolor="#EFC045"
        fontWeight="700"
        fontSize="20px"
        onClick={() => dispatch(openModal({ content: <ActionsAccountPopup type="logout" />, id: 'logout_popup' }))}
      >
        {t('logout')}
      </HypeButton>
      <HypeButton
        textcolor="#FF8D8D"
        fontWeight="700"
        fontSize="20px"
        onClick={() => dispatch(openModal({ content: <ActionsAccountPopup type="delete" />, id: 'delete_popup' }))}
      >
        {t('delete_account')}
      </HypeButton>
    </StyledContainer>
  );
};

export default SettingsPopup;

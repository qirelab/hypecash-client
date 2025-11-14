import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from '@/i18n/routing';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { ArrowRight, Check, Close, Copy, PencilSimpleLine } from '@/icons';
import HypeRadio from '@/components/Common/HypeRadioButton/HypeRadio';
import HypeSwitch from '@/components/Common/HypeSwitch/HypeSwitch';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import countries from '@/store/static/countries.json';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { closeAllModals, closeModal, openModal } from '@/store/slice/modal';
import { useSettingsLogic } from '@/components/Profile/SettingsPopup/useSettingsLogic';
import { RootState } from '@/store/store';
import { setNameEdit as setNameEditAction } from '@/store/slice/settings';
import { useSession } from '@/hooks/use-session';
import { handleGetUserStats } from '@/api/user';
import { useUtils } from '@/utils/utils';
import ActionsAccountPopup from '../ActionsAccountPopup/ActionsAccountPopup';
import EditNamePopup from '../EditNamePopup/EditNamePopup';
import { ProfileStatistic } from '../ProfileBlock/ProfileBlock.styles';
import { SettingsItem, StyledHypeButton } from './SettingsSection/SettingsSection.styles';
import SettingsSection from './SettingsSection/SettingsSection';
import {
  StyledBackgroundContainer, StyledButton, StyledContainer,
  StyledFlagContainer,
  StyledIconContainer, StyledIdTypography, StyledInfoContainer,
  StyledSealCheck,
  StyledSettingsContainer,
  StyledTypography,
  StyledWarning,
} from './SettingsPopup.styles';

const SettingsPopup: React.FC = () => {
  const t = useTranslations();
  const router = useRouter();

  const dispatch = useDispatch();
  const tSettings = useTranslations('profile_settings');
  const nameEdit = useSelector((state: RootState) => state.settings.nameEdit);
  const setNameEdit = useCallback((value: string) => {
    dispatch(setNameEditAction(value));
  }, [dispatch]);
  const { user: userSession } = useSession();
  const [userStats, setUserStats] = useState<ProfileStatistic | null>(null);
  const { calculateLevelProgress } = useUtils();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      const responseStats = await handleGetUserStats();
      if (!isMounted) return;

      const { earnings: { earning, last30days }, countUserReffer, countCompletedOffers } = responseStats.data;
      const nextLevelThreshold = Number(process.env.NEXT_PUBLIC_LEVEL_THRESHOLD);
      const { level, progress, coinsToLevelUp } = calculateLevelProgress(earning, nextLevelThreshold);

      setUserStats({
        level, progress, coinsToLevelUp, earning,
        last30days, countUserReffer, countCompletedOffers,
      });
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, [userSession]);

  const {
    openEmailEdit, setOpenEmailEdit,
    openNameEdit, setOpenNameEdit,
    loading, isTablet,
    isPrivate, isPromoEmailsOn, referral, settingsData,
    handleUpdate, handleClose, handleCopy,
    handleToggle, handlePromoOffersChange,
    handleShowUSDChange, handleLiveStatsChange, user,
    isEditNameInputOpen, setIsEditNameInputOpen,
    isEditNamePopupOpen, setIsEditNamePopupOpen,
  } = useSettingsLogic();

  const {
    name, email, uid, signUpCountryCode,
    avatarUrl, createdAt, emailVerified,
  } = user!;

  const handleOpenNameEdit = useCallback(() => {
    setOpenNameEdit(true);
    if (isTablet) {
      setIsEditNamePopupOpen(true);
      dispatch(openModal({ content: <EditNamePopup />, id: 'edit_name_popup', onClose: handleClose }));
    } else setIsEditNameInputOpen(true);
  }, [dispatch, isTablet, setIsEditNamePopupOpen, setIsEditNameInputOpen, setOpenNameEdit, handleClose]);

  useEffect(() => {
    if (!isTablet && isEditNamePopupOpen && openNameEdit) {
      setIsEditNameInputOpen(true);
      setIsEditNamePopupOpen(false);
      dispatch(closeModal('edit_name_popup'));
    }
    if (!openNameEdit) {
      setIsEditNameInputOpen(false);
      setIsEditNamePopupOpen(false);
      dispatch(closeModal('edit_name_popup'));
    }
    if (isTablet && !isEditNamePopupOpen && openNameEdit) {
      setIsEditNameInputOpen(false);
      setIsEditNamePopupOpen(true);
      dispatch(openModal({ content: <EditNamePopup />, id: 'edit_name_popup', onClose: handleClose }));
    }
  }, [isTablet, isEditNamePopupOpen, openNameEdit, isEditNameInputOpen]);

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
      content: <HypeSwitch checked={settingsData.liveStats} onChange={handleLiveStatsChange} />,
    },
    {
      label: 'Email',
      type: 'email',
      content: (
        <Box display="flex" flexWrap="nowrap" overflow="hidden" alignItems="center" gap="10px">
          <Typography whiteSpace="nowrap" overflow="hidden" textOverflow="ellipsis" fontWeight={700}>{email}</Typography>
          {emailVerified ? (
            <StyledSealCheck fill="#91FF4D" />
          ) : (
            <>
              <>
                <StyledWarning fill="#EFC045" />
                <HypeButton startIcon={<PencilSimpleLine size="20px" fill="#91FF4D" />} onClick={() => setOpenEmailEdit(true)} />
              </>
            </>
          )}
        </Box>
      ),
    },
    {
      label: tSettings('receive_promotional_offers'),
      content: <HypeSwitch checked={isPromoEmailsOn} onChange={(event) => handlePromoOffersChange(event.target.checked)} />,
    },
  ], [isPrivate, email, emailVerified, settingsData, openEmailEdit, handleToggle]);

  const informationItems: SettingsItem[] = useMemo(() => [
    {
      label: 'HypeCash ID',
      content: (
        <StyledIconContainer>
          <StyledIdTypography fontWeight={700}>{uid}</StyledIdTypography>
          <HypeButton startIcon={<Copy size="20px" fill="#91FF4D" />} onClick={handleCopy} />
        </StyledIconContainer>
      ),
    },
    {
      label: tSettings('referrer'),
      content: <Typography fontWeight={700}>{userStats ? userStats.countUserReffer : '-'}</Typography>,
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
  ], [settingsData, referral, createdAt, userStats]);


  return (
    <StyledContainer>
      <Box display="flex" gap="20px" alignItems="center">
        <HypeAvatar size="80px" src={avatarUrl} />
        <Box display="flex" flexDirection="column" gap="10px" overflow="hidden">
          {isEditNameInputOpen ? (
            <Box display="flex" gap="10px" justifyContent="center">
              <HypeInput
                backgroundcolor="#1C2147"
                value={nameEdit}
                onChange={(e) => {
                  if (e.target.value.length <= 30) setNameEdit(e.target.value);
                }}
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
              <Box height="48px" maxWidth="400px" display="flex" alignItems="center">
                <StyledTypography variant="h5" fontWeight={700}>{name}</StyledTypography>
              </Box>
              <HypeButton
                startIcon={<PencilSimpleLine size="24px" fill="#91FF4D" onClick={handleOpenNameEdit} />}
              />
            </StyledIconContainer>
          )}
          <StyledIconContainer>
            <StyledFlagContainer countryCode={signUpCountryCode.toLocaleLowerCase()} />
            <Typography fontWeight={700}>{countries[signUpCountryCode as keyof typeof countries]}</Typography>
          </StyledIconContainer>
        </Box>
      </Box>
      <StyledSettingsContainer>
        <SettingsSection title={t('information')} items={informationItems} />
        <SettingsSection
          title={t('settings')}
          items={settingsItems}
          openEmailEdit={openEmailEdit}
          setOpenEmailEdit={setOpenEmailEdit}
        />
      </StyledSettingsContainer>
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
          <StyledHypeButton
            color="success"
            width="48px"
            height="48px"
            variant="contained"
            startIcon={<ArrowRight size="24px" />}
            onClick={() => {
              dispatch(closeAllModals());
              router.push('affiliates#referral-section');
            }}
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

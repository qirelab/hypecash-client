import { useTranslations } from 'next-intl';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AxiosError } from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { useAuthStore } from '@/hooks/use-auth-store';
import { User, UserSettings } from '@/configs/api-contracts';
import LocalStorageSDK from '@/store/storage/storage';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { RootState } from '@/store/store';
import { setNameEdit as setNameEditAction, setOpenNameEdit as setOpenNameEditAction } from '@/store/slice/settings';
import { handleUserAffiliatesStats } from '@/api/affiliates';
import { useUtils } from '@/utils/utils';
import { handleUserUpdate } from '@/api/user';

export const useSettingsLogic = () => {
  const tSettings = useTranslations('profile_settings');
  const t = useTranslations('');
  const { user, set } = useAuthStore();
  const { getInfoByTier } = useUtils();
  const dispatch = useDispatch();
  const [openEmailEdit, setOpenEmailEdit] = useState(false);
  const openNameEdit = useSelector((state: RootState) => state.settings.openNameEdit);
  const setOpenNameEdit = useCallback((value: boolean) => {
    dispatch(setOpenNameEditAction(value));
  }, [dispatch]);
  const [loading, setLoading] = useState(false);
  const [isEditNameInputOpen, setIsEditNameInputOpen] = useState(false);
  const [isEditNamePopupOpen, setIsEditNamePopupOpen] = useState(false);
  const {
    name, uid, private: privateAccount, promoEmailsOn,
  } = user!;

  const nameEdit = useSelector((state: RootState) => state.settings.nameEdit);
  const setNameEdit = useCallback((value: string) => {
    dispatch(setNameEditAction(value));
  }, [dispatch]);
  const [isPrivate, setIsPrivate] = useState(privateAccount);
  const [isPromoEmailsOn, setIsPromoEmailsOn] = useState(promoEmailsOn);
  const [referral, setReferral] = useState(0);
  const [settingsData, setSettingsData] = useState<UserSettings>({
    showUSD: false,
    liveStats: false,
  });
  const [isTablet, setIsTablet] = useState(false);
  const prevOpen = useRef(openNameEdit);

  useEffect(() => {
    const handleResize = () => {
      setIsTablet(window.innerWidth <= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const saveSettings = (newSettings: UserSettings) => {
    LocalStorageSDK.set(uid, newSettings);
    setSettingsData(newSettings);
  };

  const handleShowUSDChange = useCallback(({ target: { checked } }: React.ChangeEvent<HTMLInputElement>) => {
    const updatedSettings = { ...settingsData, showUSD: checked };
    saveSettings(updatedSettings);
  }, [settingsData, saveSettings]);

  const handleLiveStatsChange = useCallback(({ target: { checked } }: React.ChangeEvent<HTMLInputElement>) => {
    const updatedSettings = { ...settingsData, liveStats: checked };
    saveSettings(updatedSettings);
  }, [settingsData, saveSettings]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(uid);
    showSnackbar(`${t('copied')}`, 'success');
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
    try {
      if (nameEdit.trim() === '') {
        setNameEdit(name);
      } else {
        if (name !== nameEdit) {
          await handleUpdateUser({ name: nameEdit });
          dispatch(setNameEditAction(nameEdit));
        }
        showSnackbar(tSettings('username_changed'), 'success');
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    } finally {
      setLoading(false);
      setOpenNameEdit(false);
    }
  };

  const handleClose = async () => {
    setNameEdit(name);
    setIsEditNameInputOpen(false);
    setIsEditNamePopupOpen(false);
    setOpenNameEdit(false);
  };

  const handleToggle = async (value: boolean) => {
    setIsPrivate(value);
    await handleUpdateUser({ private: value });
    showSnackbar(`${tSettings('your_profile_visibility')} ${tSettings(value ? 'private' : 'public')}`, 'success');
  };

  const handlePromoOffersChange = async (value: boolean) => {
    setIsPromoEmailsOn(value);
    await handleUpdateUser({ promoEmailsOn: value });
    showSnackbar(`${tSettings('promotional_emails')} ${tSettings(value ? 'enabled' : 'disabled')}`, 'success');
  };

  useEffect(() => {
    if (!uid) return;

    LocalStorageSDK.init(uid);
    const savedSettings = LocalStorageSDK.get(uid);
    if (savedSettings) {
      setSettingsData(savedSettings as UserSettings);
    }
  }, []);

  useEffect(() => {
    if (!prevOpen.current && openNameEdit) {
      dispatch(setNameEditAction(name));
    }
    prevOpen.current = openNameEdit;
  }, [openNameEdit, name, dispatch]);

  useEffect(() => {
    let isMounted = true;

    const fetchAffiliatesStats = async () => {
      try {
        const result = await handleUserAffiliatesStats();
        if (isMounted && user) {
          const { commissionPercent } = getInfoByTier(user.tier);
          const totalEarnings = result.data.earnings.total + (result.data.earnings.commission * commissionPercent) / 100;
          setReferral(totalEarnings);
        } else if (isMounted) {
          setReferral(result.data.earnings.total);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchAffiliatesStats();

    return () => {
      isMounted = false;
    };
  }, [user, getInfoByTier]);

  return {
    openEmailEdit,
    setOpenEmailEdit,
    openNameEdit,
    setOpenNameEdit,
    loading,
    isPrivate,
    isPromoEmailsOn,
    referral,
    settingsData,
    user,
    handleUpdate,
    handleClose,
    handleCopy,
    handleToggle,
    handleShowUSDChange,
    handlePromoOffersChange,
    handleLiveStatsChange,
    isEditNameInputOpen,
    isEditNamePopupOpen,
    setIsEditNameInputOpen,
    setIsEditNamePopupOpen,
    isTablet,
  };
};
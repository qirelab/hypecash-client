'use client';
import { Box, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { BellSimple, BellSimpleUnread, Chat, MoneyFlat } from '@/icons';
import { setNotificationState } from '@/store/slice/notification';
import { Link } from '@/i18n/routing';
import { setModalState } from '@/store/slice/modal';
import SignInPopup from '@/components/HomePage/SignInPopup/SignInPopup';
import HypeAvatar from '../HypeAvatar/HypeAvatar';
import HypeButton from '../HypeButton/HypeButton';
import {
  HypeAppBarProps,
  StyledAppBar,
  StyledBoxLogo,
  StyledBoxSeparator,
  StyledHypeButtonBackground,
  StyledHypeButtonWithPadding,
  StyledHypeButtonWithToogle,
  StyledToolbar,
} from './HypeAppBar.styles';
import { useAppBarLogic } from './useAppBarLogic';
import SignUpPopup from '@/components/HomePage/SignUpPopup/SignUpPopup';

interface Notification {
  message: string;
  read: boolean;
}

const HypeAppBar: React.FC<HypeAppBarProps> = ({ handleChat, handleNotification, money, name, icon, ...props }) => {
  const appBarT = useTranslations('app_bar');
  const authT = useTranslations('auth_block');

  const {
    dispatch,
    notifications,
    setIsBlurred,
    isBlurred,
    setUnreadNotification,
    unreadNotification,
    activeButton,
    hasUnreadNotifications,
    markAllAsRead,
    handleNotificationClick,
    handleChatClick,
    handleProfileClick,
    handleCashoutClick,
    handleSignUp,
    setNotificationIcon,
    notificationIcon,
    status,
    hasUserLogged,
    setHasUserLogged,
  } = useAppBarLogic();

  useEffect(() => {
    setUnreadNotification(hasUnreadNotifications(notifications as Notification[]));
  }, [notifications]);

  useEffect(() => {
    setNotificationIcon(() => (unreadNotification ? BellSimpleUnread : BellSimple));
  }, [unreadNotification]);

  useEffect(() => {
    setHasUserLogged(status === 'authenticated');
  }, [status]);

  useEffect(() => {
    const handleScroll = () => {
      setIsBlurred(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    switch (activeButton) {
      case 'notification':
        if (hasUnreadNotifications(notifications)) {
          dispatch(setNotificationState(markAllAsRead(notifications)));
        }
        handleNotification?.();
        break;
      case 'chat':
        handleChat?.();
        break;
    }
  }, [activeButton]);


  return (
    <StyledAppBar position="sticky" {...props} isBlurred={isBlurred}>
      <StyledToolbar>
        <Link href="/" passHref>
          <StyledBoxLogo display="flex" alignItems="center" gap="24px">
            <img src="/images/logo.png" alt="logo" />
            <Typography fontWeight={900} fontSize={64}>{appBarT('brand.hype')}<span>{appBarT('brand.cash')}</span></Typography>
          </StyledBoxLogo>
        </Link>
        {!hasUserLogged ? (
          <Box display="flex" alignItems="center" gap="10px" fontSize="16px" fontWeight={900}>
            <StyledHypeButtonBackground
              texttransform="uppercase"
              width="120px"
              height="68px"
              color="secondary"
              variant="contained"
              borderradius="10px"
              onClick={() => dispatch(setModalState({ content: <SignInPopup />, showModal: true }))}
            >
              {authT('sign_in')}
            </StyledHypeButtonBackground>
            <HypeButton
              texttransform="uppercase"
              width="120px"
              height="68px"
              color="success"
              variant="contained"
              borderradius="10px"
              onClick={() => dispatch(setModalState({ content: <SignUpPopup />, showModal: true }))}
            >
              {authT('sign_up')}
            </HypeButton>
          </Box>
        ) : (
          <Box display="flex" alignItems="center" gap="10px">
            <Box display="flex" alignItems="center" gap="18px">
              <StyledHypeButtonWithPadding
                color="secondary"
                variant="contained"
                height="68px"
                fontweight="700"
                fontsize="16px"
                textMaxWidth="100px"
                onClick={handleCashoutClick}
              >
                <Box display="flex" alignItems="center" gap="10px" justifyContent="center">
                  <MoneyFlat fill="#91FF4D" size="32px" />
                  <StyledBoxSeparator background="#A7B1F4" width="1px" height="16px" borderRadius="10px" />
                  <p>${money}</p>
                </Box>
              </StyledHypeButtonWithPadding>
              <StyledBoxSeparator width="1px" height="32px" borderRadius="10px" />
              <Link href="/profile" passHref>
                <StyledHypeButtonWithPadding
                  startIcon={<HypeAvatar showBorder={true} src={icon} size="36px" />}
                  color="secondary"
                  variant="contained"
                  height="68px"
                  fontweight="700"
                  fontsize="16px"
                  onClick={handleProfileClick}
                >
                  <p>{name}</p>
                </StyledHypeButtonWithPadding>
              </Link>
            </Box>
            <StyledHypeButtonWithToogle
              active={activeButton === 'notification'}
              startIcon={
                React.createElement(notificationIcon, {
                  size: '32px',
                  fill: activeButton === 'notification' ? '#91FF4D' : '#A7B1F4',
                })
              }
              width="68px"
              height="68px"
              color="secondary"
              variant="contained"
              borderradius="10px"
              onClick={handleNotificationClick}
            />
            <StyledHypeButtonWithToogle
              active={activeButton === 'chat'}
              startIcon={<Chat size="32px" fill={activeButton === 'chat' ? '#91FF4D' : '#A7B1F4'} />}
              width="68px"
              height="68px"
              color="secondary"
              variant="contained"
              borderradius="10px"
              onClick={handleChatClick}
            />
          </Box>
        )}
      </StyledToolbar>
    </StyledAppBar>
  );
};

export default HypeAppBar;

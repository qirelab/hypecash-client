'use client';
import { Box, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { BellSimple, BellSimpleUnread, Chat, MoneyFlat } from '@/icons';
import { setNotificationState } from '@/store/slice/notification';
import { Link } from '@/i18n/routing';
import SignInPopup from '@/components/SignInPopup/SignInPopup';
import { openModal } from '@/store/slice/modal';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';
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

interface Notification {
  message: string;
  read: boolean;
}

const HypeAppBar: React.FC<HypeAppBarProps> = ({ handleChat, handleNotification, ...props }) => {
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
    setNotificationIcon,
    notificationIcon,
    user,
  } = useAppBarLogic();

  useEffect(() => {
    setUnreadNotification(hasUnreadNotifications(notifications as Notification[]));
  }, [notifications]);

  useEffect(() => {
    setNotificationIcon(() => (unreadNotification ? BellSimpleUnread : BellSimple));
  }, [unreadNotification]);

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
    <StyledAppBar position="sticky" {...props} isblurred={isBlurred}>
      <StyledToolbar>
        <Link href="/" passHref>
          <StyledBoxLogo display="flex" alignItems="center" gap="24px">
            <img src="/images/logo-new.svg" alt="logo" />
            <Typography
              fontWeight={900}
              fontSize={64} color="#FFF">
              {appBarT('brand.hype')}<span>{appBarT('brand.cash')}</span>
            </Typography>
          </StyledBoxLogo>
        </Link>
        {!user ? (
          <Box display="flex" alignItems="center" gap="10px" fontSize="16px" fontWeight={900}>
            <StyledHypeButtonBackground
              texttransform="uppercase"
              width="120px"
              height="68px"
              color="secondary"
              variant="contained"
              borderradius="10px"
              onClick={() => dispatch(openModal({ 
                content: <SignInPopup />, 
                id: 'signin-popup', 
                withoutBackButton: true, 
                fullScreenOnMobile: true,
              }))}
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
              onClick={() => dispatch(openModal({ 
                content: <SignUpPopup />, 
                id: 'signup-popup', 
                withoutBackButton: true, 
                fullScreenOnMobile: true,
              }))}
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
                fontWeight="700"
                fontSize="16px"
                textmaxwidth="100px"
                onClick={handleCashoutClick}
              >
                <Box display="flex" alignItems="center" gap="10px" justifyContent="center">
                  <MoneyFlat fill="#91FF4D" size="32px" />
                  <StyledBoxSeparator background="#A7B1F4" width="1px" height="16px" borderRadius="10px" />
                  <p>${user.balance / 1000}</p>
                </Box>
              </StyledHypeButtonWithPadding>
              <StyledBoxSeparator width="1px" height="32px" borderRadius="10px" />
              <Link href="/dashboard/profile" passHref>
                <StyledHypeButtonWithPadding
                  startIcon={<HypeAvatar showborder={true} src={user.avatarUrl} size="36px" />}
                  color="secondary"
                  variant="contained"
                  height="68px"
                  fontWeight="700"
                  fontSize="16px"
                  onClick={handleProfileClick}
                >
                  <p>{user.name}</p>
                </StyledHypeButtonWithPadding>
              </Link>
            </Box>
            <StyledHypeButtonWithToogle
              active={activeButton === 'chat'}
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

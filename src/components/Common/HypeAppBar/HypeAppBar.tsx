'use client';
import { Box, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BellSimple, BellSimpleUnread, Chat } from '@/icons';
import { Link } from '@/i18n/routing';
import SignInPopup from '@/components/SignInPopup/SignInPopup';
import { openModal } from '@/store/slice/modal';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import HypeAvatar from '../HypeAvatar/HypeAvatar';
import HypeButton from '../HypeButton/HypeButton';
import {
  HypeAppBarProps,
  StyledAppBar,
  StyledBoxLogo,
  StyledBoxSeparator,
  StyledHypeButton,
  StyledHypeButtonBackground,
  StyledHypeButtonWithPadding,
  StyledToolbar,
} from './HypeAppBar.styles';
import { useAppBarLogic, type Notification } from './useAppBarLogic';
import HypeBalanceButton from './HypeBalanceButton/HypeBalanceButton';
import HypeIconToogleButton from './HypeIconToogleButton/HypeIconToogleButton';

const HypeAppBar: React.FC<HypeAppBarProps> = ({ handleChat, handleNotification, ...props }) => {
  const authT = useTranslations('auth_block');
  const { width } = useBreakpoint();
  const [isTablet, setIsTablet] = useState(false);
  const hideNotifications = false; // ! hidden-functionality - notifications
  const hideChat = false; // ! hidden-functionality - chat

  const {
    dispatch,
    notifications,
    setIsBlurred,
    isBlurred,
    setUnreadNotification,
    unreadNotification,
    activeButton,
    hasUnreadNotifications,
    handleNotificationClick,
    handleChatClick,
    handleProfileClick,
    handleCashoutClick,
    setNotificationIcon,
    notificationIcon,
    isNotificationModalOpen,
    user,
    chatOpen,
  } = useAppBarLogic();

  const temporaryDrawer = chatOpen && width <= 1458;

  useEffect(() => {
    setUnreadNotification(hasUnreadNotifications(notifications as Notification[]));
  }, [notifications]);

  useEffect(() => {
    setNotificationIcon(() => (unreadNotification ? BellSimpleUnread : BellSimple));
  }, [unreadNotification]);

  useEffect(() => {
    switch (activeButton) {
      case 'notification':
        handleNotification?.();
        break;
      case 'chat':
        handleChat?.();
        break;
    }
  }, [activeButton]);

  useEffect(() => {
    const handleResize = () => {
      setIsTablet(window.innerWidth <= 1024);
    };

    const handleScroll = () => {
      setIsBlurred(window.scrollY > 0);
    };

    handleResize();
    handleScroll();

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <StyledAppBar position="sticky" {...props} isblurred={isBlurred} isLoggedIn={!!user}>
      <StyledToolbar>
        {isTablet && user ?
          <HypeButton onClick={handleProfileClick} disableRipple>
            <HypeAvatar showborder={true} src={user.avatarUrl} size="48px" />
          </HypeButton>
          : <Link href="/" passHref>
            <StyledBoxLogo display="flex" alignItems="center" gap="24px">
              <img src="/images/logo-new.svg" alt="logo" />
              <Typography
                fontWeight={900}
                fontSize={64} color="#FFF">
                Hype<span>Cash</span>
              </Typography>
            </StyledBoxLogo>
          </Link>
        }
        {!user &&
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
            <StyledHypeButton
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
            </StyledHypeButton>
          </Box>
        }
        {user && !isTablet &&
          <Box display="flex" alignItems="center" gap="10px" mr={temporaryDrawer ? '398px' : ''}>
            <Box display="flex" alignItems="center" gap="18px">
              <HypeBalanceButton onClick={handleCashoutClick} balance={user.balance} />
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
            {hideNotifications && <HypeIconToogleButton
              isActive={isNotificationModalOpen}
              icon={notificationIcon}
              onClick={handleNotificationClick}
            />}
            {hideChat && !temporaryDrawer && <HypeIconToogleButton
              isActive={chatOpen}
              icon={Chat}
              onClick={handleChatClick}
            />}
          </Box>
        }
        {user && isTablet &&
          <>
            <HypeBalanceButton onClick={handleCashoutClick} balance={user.balance} />
            {hideNotifications &&<HypeIconToogleButton
              isActive={isNotificationModalOpen}
              icon={notificationIcon}
              onClick={handleNotificationClick}
            />}
          </>
        }
      </StyledToolbar>
    </StyledAppBar>
  );
};

export default HypeAppBar;

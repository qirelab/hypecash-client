import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from '@/i18n/routing';
import { setModalState } from '@/store/slice/modal';
import { RootState } from '@/store/store';
import { BellSimple } from '@/icons';
import { useSession } from '@/hooks/use-session';

export interface Notification {
  message: string;
  read: boolean;
}

export function useAppBarLogic() {
  const [activeButton, setActiveButton] = useState<'notification' | 'chat' | null>(null);
  const { status } = useSession();
  const [hasUserLogged, setHasUserLogged] = useState(false);
  const [unreadNotification, setUnreadNotification] = useState(false);
  const [notificationIcon, setNotificationIcon] = useState(() => BellSimple);
  const [isBlurred, setIsBlurred] = useState(false);
  const router = useRouter();
  const notifications = useSelector((state: RootState) => state.notificationSliceMode.notifications);
  const dispatch = useDispatch();

  const hasUnreadNotifications = (notifications: Notification[]): boolean => {
    return notifications.some((notification) => !notification.read);
  };
  
  const markAllAsRead = (notifications: Notification[]): Notification[] => 
    notifications.map(notification => ({
      ...notification,
      read: true,
    }));  
  
  const handleNotificationClick = () => 
    setActiveButton(activeButton === 'notification' ? null : 'notification');
    
  const handleChatClick = () => 
    setActiveButton(activeButton === 'chat' ? null : 'chat');
    
  const handleProfileClick = () => router.replace('/profile');
    
  const handleCashoutClick = () => router.replace('/cashout');
    
  const handleSignIn = () => dispatch(setModalState({ content:'Sign In', showModal:true }));
    
  const handleSignUp = () => dispatch(setModalState({ content:'Sign Up', showModal:true }));    

  return {
    dispatch,
    notifications,
    router,
    setIsBlurred,
    isBlurred,
    setUnreadNotification,
    unreadNotification,
    setActiveButton,
    activeButton,
    hasUnreadNotifications,
    markAllAsRead,
    handleNotificationClick,
    handleChatClick,
    handleProfileClick,
    handleCashoutClick,
    handleSignIn,
    handleSignUp,
    setNotificationIcon,
    notificationIcon,
    status,
    hasUserLogged,
    setHasUserLogged,
  };
}
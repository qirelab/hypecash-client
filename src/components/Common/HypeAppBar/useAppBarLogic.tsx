import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from '@/i18n/routing';
import { RootState } from '@/store/store';
import { openModal } from '@/store/slice/modal';
import { markAllRead } from '@/store/slice/notification';
import { BellSimple } from '@/icons';
import { useAuthStore } from '@/hooks/use-auth-store';
import NotificationPopup from '@/components/NotificationPopup/NotificationPopup';

export interface Notification {
  type: 'offer' | 'review',
  data: unknown;
  read: boolean;
}

export function useAppBarLogic() {
  const [activeButton, setActiveButton] = useState<'notification' | 'chat' | null>(null);
  const { user, status } = useAuthStore();
  const [unreadNotification, setUnreadNotification] = useState(false);
  const [notificationIcon, setNotificationIcon] = useState(() => BellSimple);
  const [isBlurred, setIsBlurred] = useState<boolean>(false);
  const router = useRouter();
  const notifications = useSelector((state: RootState) => state.notificationSliceMode.notifications);
  const dispatch = useDispatch();
  const modals = useSelector((state: RootState) => state.modalSliceMode.modals);
  const isNotificationModalOpen = Boolean(modals.find((modal) => modal.id === 'notifications'));

  const hasUnreadNotifications = (notifications: Notification[]): boolean => {
    return notifications.some((notification) => !notification.read);
  };

  const markAllAsRead = () => {
    dispatch(markAllRead());
  };

  const handleNotificationClick = () => {
    setActiveButton(activeButton === 'notification' ? null : 'notification');
    dispatch(openModal(
      { content: <NotificationPopup notifications={notifications} onMarkAllRead={markAllAsRead} />, id: 'notifications' }
    ));
  };

  const handleChatClick = () =>
    setActiveButton(activeButton === 'chat' ? null : 'chat');

  const handleProfileClick = () => router.push('/dashboard/profile');

  const handleCashoutClick = () => router.push('/dashboard/cashout');

  useEffect(() => {
    const fetchNotifications = async () => {
      // to be implemented
    };

    fetchNotifications();
  }, []);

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
    handleNotificationClick,
    handleChatClick,
    handleProfileClick,
    handleCashoutClick,
    setNotificationIcon,
    notificationIcon,
    isNotificationModalOpen,
    user,
    status,
  };
}

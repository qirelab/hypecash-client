'use client';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addCashout } from '@/store/slice/cashout';
import { socketService } from '@/configs/socket';
import { useAuthStore } from '@/hooks/use-auth-store';

const WebSocketInitializer = () => {
  const dispatch = useDispatch();
  const { set, user } = useAuthStore();
  useEffect(() => {
    socketService.connect(set, user);
    const socket = socketService.getSocket();

    if (socket) {
      socket.on('newCashout', (cashout) => {
        dispatch(addCashout(cashout));
      });
    }

    return () => {
      if (socket) {
        socket.off('newCashout');
      }
    };
  }, [dispatch]);

  return null;
};

export default WebSocketInitializer;
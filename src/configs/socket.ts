import { io, Socket } from 'socket.io-client';
import { StoreApi } from 'zustand';
import { AuthStore } from '@/hooks/use-auth-store';
import { socketEvents } from '@/utils/socketEvents';

const SOCKET_SERVER_URL = process.env.NEXT_PUBLIC_SERVER || 'http://localhost:4000';
class SocketService {
  private socket: Socket | null = null;

  connect(set: StoreApi<AuthStore>['setState']) {
    if (!this.socket) {
      this.socket = io(SOCKET_SERVER_URL, {
        withCredentials: true,
      });
      this.socket.on('updateBalance', (balance) => {
        if (!set) return;
        set((prev) => {
          if (!prev.user) return prev;

          return {
            ...prev,
            user: {
              ...prev.user,
              balance: balance,
            },
          };
        });
      });
      this.socket.on('updateTier', (newTier) => {
        if (!set) return;
        set((prev) => {
          if (!prev.user) return prev;

          return {
            ...prev,
            user: {
              ...prev.user,
              tier: newTier,
            },
          };
        });
      });
      this.socket.on('updateOffer', (offerId) => {
        socketEvents.emit('offer:updated', offerId);
      });
    }
  }

  getSocket(): Socket | null {
    return this.socket;

  }
  createRoom(uid: string) {
    this.socket?.emit('createRoomUser', uid);
  }

  leaveRoom(uid: string) {
    this.socket?.emit('leaveRoomUser', uid);
  }
}

export const socketService = new SocketService();
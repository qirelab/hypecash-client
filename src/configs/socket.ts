import { AuthStore, useAuthStore } from '@/hooks/use-auth-store';
import { io, Socket } from 'socket.io-client';
import { StoreApi } from 'zustand';
import { User } from './api-contracts';

const SOCKET_SERVER_URL = process.env.NEXT_PUBLIC_SERVER || 'http://localhost:4000';
class SocketService {
  private socket: Socket | null = null;

  connect(set: StoreApi<AuthStore>['setState'], user: User | null) {
    if (!this.socket) {
      this.socket = io(SOCKET_SERVER_URL, {
        withCredentials: true,
      });
      this.socket.on("connect_error", (err) => {
        console.error(err);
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
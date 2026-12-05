import { io } from 'socket.io-client';
import { useAuthStore } from './store/useAuthStore';

let socket = null;

export function getSocket() {
  const token = useAuthStore.getState().token;

  if (!socket && token) {
    socket = io('/', { auth: { token } });
  }

  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

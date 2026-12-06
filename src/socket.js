import { io } from 'socket.io-client';
import { useAuthStore } from './store/useAuthStore';

let socket = null;

export function getSocket() {
  const token = useAuthStore.getState().token;

  if (!socket) {
    socket = token ? io('/', { auth: { token } }) : null;
  }

  return socket;
}

export function resetSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

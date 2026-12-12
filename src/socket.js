import { io } from 'socket.io-client';
import { useAuthStore } from './store/useAuthStore';

let socket = null;
let socketToken = null;

export function getSocket() {
  const token = useAuthStore.getState().token;

  if (!token) return null;

  if (socket && socketToken !== token) {
    resetSocket();
  }

  if (!socket) {
    socketToken = token;
    socket = io('/', {
      auth: { token },
      reconnectionAttempts: 3,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 10000,
    });
  }

  return socket;
}

export function resetSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
    socketToken = null;
  }
}

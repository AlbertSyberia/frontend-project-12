import request from './request';
import { useAuthStore } from '../store/useAuthStore';
import { getSocket, disconnectSocket } from '../socket'

export async function sendingAuth(authData) {
  const { token, username } = await request('POST', '/login', { body: authData });
  useAuthStore.getState().setAuth({ token, username });
  getSocket();
  return { token, username };
}

export async function logout(navigate) {
  disconnectSocket()
  useAuthStore.getState().endSession();
  navigate('/login');
}

export function isAuthorized() {
  return Boolean(useAuthStore.getState().token);
}
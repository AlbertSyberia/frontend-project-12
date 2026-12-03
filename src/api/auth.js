import request from './request';
import { useAuthStore } from '../store/authStore';

export async function sendingAuth(authData) {
  const { token, username } = await request('POST', '/login', { body: authData });
  useAuthStore.getState().setAuth({ token, username })
  return { token, username };
}

export async function logout() {
    useAuthStore.getState().endSession();
}

export function isAuthorized() {
  return Boolean(useAuthStore.getState().token);
}
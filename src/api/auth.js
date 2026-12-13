import request from './request';
import { useAuthStore } from '../store/useAuthStore';

export async function sendingAuth(authData) {
  const { token, username } = await request('POST', '/login', { body: authData });
  useAuthStore.getState().setAuth({ token, username });
  return { token, username };
}

export async function sendingRegistration(registrationData) {
  const { token, username } = await request('POST', '/signup', {
    body: {
      username: registrationData.username,
      password: registrationData.password,
    },
  });

  if (!token) {
    const error = new Error('Missing authentication token in signup response');
    error.code = 'MISSING_AUTH_TOKEN';
    throw error;
  }

  useAuthStore.getState().setAuth({ token, username });
  return { token, username };
}

export async function logout(navigate) {
  useAuthStore.getState().endSession();
  navigate('/login');
}

export function isAuthorized() {
  return Boolean(useAuthStore.getState().token);
}

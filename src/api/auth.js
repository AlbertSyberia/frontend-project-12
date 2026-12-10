import request from './request';
import { useAuthStore } from '../store/useAuthStore';
import { getSocket, resetSocket } from '../socket';

export async function sendingAuth(authData) {
  const { token, username } = await request('POST', '/login', { body: authData });
  useAuthStore.getState().setAuth({ token, username });
  getSocket();
  return { token, username };
}

export async function sendingRegistration(registrationData) {
  try {
    const { token, username } = await request('POST', '/signup', {
      body: {
        username: registrationData.username,
        password: registrationData.password,
      },
    });

    if (!token) {
      throw new Error('Ошибка регистрации: отсутствует токен');
    }

    useAuthStore.getState().setAuth({ token, username });
    getSocket();
    return { token, username };
  } catch (e) {
    if (e.status === 409) {
      const err = new Error('Пользователь с таким логином уже существует');
      err.status = 409;
      throw err;
    }
    throw e;
  }
}

export async function logout(navigate) {
  resetSocket();
  useAuthStore.getState().endSession();
  navigate('/login');
}

export function isAuthorized() {
  return Boolean(useAuthStore.getState().token);
}

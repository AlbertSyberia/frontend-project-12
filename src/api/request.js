import { useAuthStore } from '../store/authStore';

const request = async (method, path, { token, body } = {}) => {
    const storedToken = token ?? useAuthStore.getState().token
    const response = await fetch(`/api/v1${path}`, {
    method,
    headers: {
      ...(storedToken ? { Authorization: `Bearer ${storedToken}` } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
};

export default request;
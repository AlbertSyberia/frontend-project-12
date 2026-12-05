import { useAuthStore } from '../store/useAuthStore';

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
  const text = await response.text();
  let data = null;
  if (text) {
    try { data = JSON.parse(text); } catch {null}
  }

  if (!response.ok) {
    const error = new Error(data?.detail ?? `HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return data;
};

export default request;
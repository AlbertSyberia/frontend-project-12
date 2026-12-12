import { useAuthStore } from '../store/useAuthStore';

const request = async (method, path, { token, body } = {}) => {
    const storedToken = token ?? useAuthStore.getState().token
    let response;
    try {
      response = await fetch(`/api/v1${path}`, {
        method,
        headers: {
          ...(storedToken ? { Authorization: `Bearer ${storedToken}` } : {}),
          ...(body ? { 'Content-Type': 'application/json' } : {}),
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
        signal: AbortSignal.timeout(10_000),
      });
    } catch (cause) {
      const error = new Error('Network request failed');
      error.code = 'NETWORK_ERROR';
      error.cause = cause;
      throw error;
    }

  let text;
  try {
    text = await response.text();
  } catch (cause) {
    const error = new Error('Network response could not be read');
    error.code = 'NETWORK_ERROR';
    error.cause = cause;
    throw error;
  }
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
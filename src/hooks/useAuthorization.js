import { isAuthorized } from '../api/auth';

export const useAuthorization = () => {
  const authorized = isAuthorized();
  return { authorized };
};
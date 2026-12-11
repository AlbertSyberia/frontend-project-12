import { useAuthStore } from '../store/useAuthStore';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../api/auth';
import { Button } from '@mantine/core';
import { useTranslation } from 'react-i18next';

const ChatHeader = () => {
  const { t } = useTranslation();
  const token = useAuthStore((state) => state.token);
  const navigate = useNavigate();

  return (
    <div className="app-header">
      <h2>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          {t('common.chatHeader')}
        </Link>
      </h2>
      {token && (
        <Button type="submit" style={{cursor: 'pointer'}} onClick={() => logout(navigate)}>{t('common.exit')}</Button>
      )}
    </div>
  );
};

export default ChatHeader;

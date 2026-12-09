import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { logout } from '../api/auth';
import { Button } from '@mantine/core';

const ChatHeader = () => {
  const token = useAuthStore((state) => state.token);
  const navigate = useNavigate();

  return (
    <div className="app-header">
      <h2>Обучающий чат</h2>
      {token && (
        <Button type="submit" style={{cursor: 'pointer'}} onClick={() => logout(navigate)}>Выйти</Button>
      )}
    </div>
  );
};

export default ChatHeader;

import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { logout } from '../api/auth';
import { Button } from '@mantine/core';

const ChatHeader = () => {
  const token = useAuthStore((state) => state.token);
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', padding: '0vh 5vh', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ddd' }}>
      <h2>Обучающий чат</h2>
      {token && (
        <Button type="submit" style={{cursor: 'pointer'}} onClick={() => logout(navigate)}>Выйти</Button>
      )}
    </div>
  );
};

export default ChatHeader;

import { useAuthStore } from '../store/authStore';
import { logout } from '../api/auth';

const ChatHeader = () => {
  const token = useAuthStore((state) => state.token);

  return (
    <div>
      <h1>Обучающий чат</h1>
      {token && (
        <button type="button" onClick={logout}>
          Выйти
        </button>
      )}
    </div>
  );
};

export default ChatHeader;

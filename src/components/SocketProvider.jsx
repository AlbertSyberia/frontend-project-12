import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getSocket, resetSocket } from '../socket';
import { useAuthStore } from '../store/useAuthStore';

const SocketProvider = ({ children }) => {
  const queryClient = useQueryClient();
  const token = useAuthStore((s) => s.token);

  useEffect(() => {
    if (!token) return undefined;

    const socket = getSocket();
    if (!socket) return undefined;

    const onNewMessage = () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    };

    socket.on('newMessage', onNewMessage);

    return () => {
      socket.off('newMessage', onNewMessage);
      resetSocket();
    };
  }, [token, queryClient]);

  return children;
};

export default SocketProvider;

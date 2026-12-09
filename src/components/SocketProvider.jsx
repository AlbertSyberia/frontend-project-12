import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getSocket, resetSocket } from '../socket';
import { useAuthStore } from '../store/useAuthStore';
import { useChatStore } from '../store/useChatStore';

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

    const invalidateChannels = () => {
      queryClient.invalidateQueries({ queryKey: ['channels'] });
    };

    const onRemoveChannel = (payload) => {
      invalidateChannels();
      queryClient.removeQueries({ queryKey: ['messages', payload.id] });

      const chatState = useChatStore.getState();
      if (chatState.activeChannelId === payload.id) {
        chatState.setActiveChannel(null);
      }
    };

    socket.on('newMessage', onNewMessage);
    socket.on('newChannel', invalidateChannels);
    socket.on('renameChannel', invalidateChannels);
    socket.on('removeChannel', onRemoveChannel);

    return () => {
      socket.off('newMessage', onNewMessage);
      socket.off('newChannel', invalidateChannels);
      socket.off('renameChannel', invalidateChannels);
      socket.off('removeChannel', onRemoveChannel);
      resetSocket();
    };
  }, [token, queryClient]);

  return children;
};

export default SocketProvider;

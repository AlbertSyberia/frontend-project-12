import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createMessage } from '../api/messages';
import { isAuthorized } from '../api/auth';
import { Loader } from '../components/Loader';
import { useChatStore } from '../store/useChatStore';
import { useChannels, useMessages } from '../hooks/useChat';
import ChannelList from '../components/ChannelList';
import MessageList from '../components/MessageList';
import MessageForm from '../components/MessageForm';

const ChatPage = () => {
  const authorized = isAuthorized();
  const activeChannelId = useChatStore((s) => s.activeChannelId);
  const setActiveChannel = useChatStore((s) => s.setActiveChannel);
  const queryClient = useQueryClient();

  const { isPending, isError, data: channels } = useChannels(authorized);
  const {
    data: messages,
    isPending: messagesPending,
    isError: messagesError,
  } = useMessages(activeChannelId, authorized);

  const sendMessage = useMutation({
    mutationFn: createMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', activeChannelId] });
    },
  });

  useEffect(() => {
    if (!activeChannelId && channels?.length) {
      const generalChannel = channels.find((channel) => channel.name.toLowerCase() === 'general');
      setActiveChannel(generalChannel?.id ?? channels[0].id);
    }
  }, [channels, activeChannelId, setActiveChannel]);

  if (!authorized) return <Navigate to="/login" />;
  if (isPending) return <Loader />;
  if (isError) return <div>Не удалось загрузить каналы</div>;

  return (
    <div className="chat-page">
      <div className="chat-layout">
        <ChannelList channels={channels} activeChannelId={activeChannelId} onSelect={setActiveChannel} />
        <main className="chat-main" style={{ position: 'relative' }}>
          {activeChannelId ? (
            messagesPending ? (
              <Loader />
            ) : messagesError ? (
              <div>Не удалось загрузить сообщения</div>
            ) : (
              <>
                <div className="chat-content">
                  <MessageList messages={messages} />
                </div>
                <MessageForm
                  channelId={activeChannelId}
                  onSubmit={sendMessage.mutateAsync}
                  isPending={sendMessage.isPending}
                  isError={sendMessage.isError}
                />
              </>
            )
          ) : (
            <div></div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ChatPage;

import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import getChannels from '../api/channels';
import { getMessages, createMessage } from '../api/messages'
import { isAuthorized } from '../api/auth';
import { Loader } from '../components/Loader';
import { useChatStore } from '../store/useChatStore';

const ChatPage = () => {
  const authorized = isAuthorized();

  const activeChannelId = useChatStore((s) => s.activeChannelId);
  const setActiveChannel = useChatStore((s) => s.setActiveChannel);

  const queryClient = useQueryClient();
  const [text, setText] = useState('');

  const { isPending, isError, data: channels } = useQuery({
    queryKey: ['channels'],
    queryFn: getChannels,
    enabled: authorized,
  });

  const {
    data: messages,
    isPending: messagesPending,
    isError: messagesError,
  } = useQuery({
    queryKey: ['messages'],
    queryFn: () => getMessages(),
    enabled: authorized,
    select: (data) => data.filter((m) => m.channelId === activeChannelId),
  });

  const sendMessage = useMutation({
    mutationFn: createMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
      setText('');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage.mutate({ body: text, channelId: activeChannelId });
  };

  useEffect(() => {
    if (!activeChannelId && channels?.length) {
      setActiveChannel(channels[0].id);
    }
  }, [channels, activeChannelId, setActiveChannel]);

  if (!authorized) return <Navigate to="/login" />;
  if (isPending) return <Loader />;
  if (isError) return <div>Не удалось загрузить каналы</div>;

  return (
    <div className="chat-layout" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', height: '100vh' }}>
      <aside style={{ borderRight: '1px solid #ddd', padding: '8px' }}>
        <ul style={{ listStyleType: 'none' }}>
          {channels.map((channel) => (
            <li
              style={{ padding: '8px', cursor: 'pointer' }}
              key={channel.id}
              className={channel.id === activeChannelId ? 'active' : ''}
              onClick={() => setActiveChannel(channel.id)}
            >
              {channel.name}
            </li>
          ))}
        </ul>
      </aside>

      <main>
        {activeChannelId ? (
          messagesPending ? (
            <Loader />
          ) : messagesError ? (
            <div>Не удалось загрузить сообщения</div>
          ) : (
            <div className="chat">
              <div className="messages">
                {messages.length === 0 && <div>В этом канале пока нет сообщений</div>}
                {messages.map((message) => (
                  <div key={message.id}>
                    <span className="author">{message.username}</span>
                    <span className="text">{message.body}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Введите сообщение"
                  disabled={sendMessage.isPending}
                />
                <button type="submit" disabled={sendMessage.isPending}>
                  Отправить
                </button>
              </form>

              {sendMessage.isError && <div>Сообщение не отправлено, попробуйте ещё раз</div>}
            </div>
          )
        ) : (
          <div>Выберите канал, чтобы начать общение</div>
        )}
      </main>
    </div>
  );
};

export default ChatPage;

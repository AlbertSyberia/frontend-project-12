import { Loader } from './Loader';
import { useEffect } from 'react';
import { useMessages, useChannels } from '../hooks/useChat';
import { useSendMessage } from '../hooks/useSendMessage';
import MessageList from './MessageList';
import MessageForm from './MessageForm';
import MessageHeder from './MessageHeder';
import { useTranslation } from 'react-i18next';
import { notifications } from '@mantine/notifications';

export const ChatMessagesPanel = ({ channelId, authorized }) => {
  const { t } = useTranslation();
  const {
    data: messages,
    isPending,
    isError,
    error,
  } = useMessages(channelId, authorized);
  
  const { data: channels } = useChannels();

    useEffect(() => {
      if (!isError || !error) return;
      const errorKey = error.code === 'NETWORK_ERROR'
        ? 'errors.networkError'
        : 'errors.loadErrorMessage';
      notifications.show({
        message: t(errorKey),
        color: 'red',
      });
    }, [isError, error, t]);
  

  const sendMessage = useSendMessage(channelId);

  if (isPending) return <Loader />;
  if (isError) return <div></div>;

  const currentChannel = channels?.find((channel) => channel.id === channelId);

  return (
    <>
      <MessageHeder
        channelName={currentChannel?.name}
        messagesCount={messages.length}
      />
      <MessageList messages={messages} />
      <MessageForm
        onSubmit={sendMessage.mutateAsync}
        isPending={sendMessage.isPending}
      />
    </>
  );
};

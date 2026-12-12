import { Loader } from './Loader';
import { useEffect } from 'react';
import { useMessages } from '../hooks/useChat';
import { useSendMessage } from '../hooks/useSendMessage';
import MessageList from './MessageList';
import MessageForm from './MessageForm';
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


  return (
    <>
      <div className="chat-content">
        <MessageList messages={messages} />
      </div>
      <MessageForm
        onSubmit={sendMessage.mutateAsync}
        isPending={sendMessage.isPending}
      />
    </>
  );
};

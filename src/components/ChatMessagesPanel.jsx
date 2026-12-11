import { Loader } from './Loader';
import { useMessages } from '../hooks/useChat';
import { useSendMessage } from '../hooks/useSendMessage';
import MessageList from './MessageList';
import MessageForm from './MessageForm';
import { useTranslation } from 'react-i18next';

export const ChatMessagesPanel = ({ channelId, authorized }) => {
  const { t } = useTranslation();
  const {
    data: messages,
    isPending,
    isError,
  } = useMessages(channelId, authorized);

  const sendMessage = useSendMessage(channelId);

  if (isPending) return <Loader />;
  if (isError) return <div>{t('errors.loadErrorMessage')}</div>;

  return (
    <>
      <div className="chat-content">
        <MessageList messages={messages} />
      </div>
      <MessageForm
        channelId={channelId}
        onSubmit={sendMessage.mutateAsync}
        isPending={sendMessage.isPending}
        isError={sendMessage.isError}
      />
    </>
  );
};
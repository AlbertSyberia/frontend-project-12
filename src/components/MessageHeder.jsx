
import { useTranslation } from 'react-i18next';

const MessageHeder = ({ channelName, messagesCount }) => {
  const { t } = useTranslation();

  return (
    <div className="message-heder">
      <h4 style={{margin: '0'}}>{`# ${channelName ?? ''}`}</h4>
        <span className="ms-2 text-muted">
            {t('count.messagesCount', { count: messagesCount })}
        </span>
    </div>
  );
};

export default MessageHeder;
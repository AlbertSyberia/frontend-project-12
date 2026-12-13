import { useState } from 'react';
import { Button } from '@mantine/core';
import NewChannelForm from './NewChannelForm';
import ChannelManage from './ChannelManage';
import { useTranslation } from 'react-i18next';

const ChannelList = ({ channels, activeChannelId, onSelect, onDelete, onRename, isManaging }) => {
  const [modalOpened, setModalOpened] = useState(false);
  const { t } = useTranslation();

  return (
    <aside className="channel-list">
      <div className="channel-list-header">
        <h3 style={{ marginTop: 0 }}>{t('chatPage.titleChannel')}</h3>
        <Button
          variant="outline"
          color='gray'
          className='control-btn'
          disabled={isManaging}
          onClick={() => setModalOpened(true)}
        >
          +
        </Button>
      </div>

      <ul style={{ paddingLeft: '2vh' }}>
        {channels.map((channel) => (
          <li
            key={channel.id}
            className={`list ${channel.id === activeChannelId ? 'active' : ''}`}
            onClick={() => onSelect(channel.id)}
          >
            <Button
              type="button"
              variant="subtle"
              color="gray"
              aria-label={`# ${channel.name}`}
            >
              {channel.name}
            </Button>
            {channel.removable && (
              <ChannelManage
                onDelete={() => onDelete(channel.id)}
                onRename={() => onRename(channel.id)}
                disabled={isManaging}
              />
            )}
          </li>
        ))}
      </ul>

      <NewChannelForm
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
      />
    </aside>
  );
};

export default ChannelList;

import { useRef } from 'react';
import NewChannelForm from './NewChannelForm';
import ChannelManage from './ChannelManage';
import { useTranslation } from 'react-i18next';

const ChannelList = ({ channels, activeChannelId, onSelect, onDelete, onRename, isManaging }) => {
  const dialogRef = useRef(null);
  const { t } = useTranslation();

  const openNewChannelDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    dialog.querySelector('input')?.focus();
  };

  return (
    <aside className="channel-list">
      <div className="channel-list-header">
        <h3 style={{ marginTop: 0 }}>{t('chatPage.titleChannel')}</h3>
        <button 
          className ="control-btn"
          type="button"
          disabled={isManaging}
          onClick={openNewChannelDialog}
        >
          ⊞
        </button>
      </div>

      <ul style={{ paddingLeft: '2vh' }}>
          {channels.map((channel) => (
            <li
              key={channel.id}
              className={channel.id === activeChannelId ? 'active' : ''}
              onClick={() => onSelect(channel.id)}
            >
            <span>{`# ${channel.name}`}</span>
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

      <dialog ref={dialogRef}>
        <NewChannelForm onClose={() => dialogRef.current?.close()} />
      </dialog>
    </aside>
  );
};

export default ChannelList;

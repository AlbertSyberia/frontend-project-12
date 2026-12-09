import { useRef } from 'react';
import NewChannelForm from './NewChannelForm';
import ChannelManage from './ChannelManage';

const ChannelList = ({ channels, activeChannelId, onSelect, onDelete, onRename }) => {
  const dialogRef = useRef(null);

  return (
    <aside className="channel-list" style={{ backgroundColor: '#f8f9fa', width: '20%', borderRight: '1px solid #ddd', padding: '20px', borderTopLeftRadius: '10px', borderBottomLeftRadius: '10px' }}>
      <div style={{ marginTop: 0, display: 'flex', justifyContent: 'space-between' }}>
        <h3 style={{ marginTop: 0 }}>Каналы</h3>
        <span style={{ marginTop: 0, cursor: 'pointer' }} onClick={() => dialogRef.current?.showModal()} p={4}>⊞</span>
      </div>

      <ul style={{ listStyleType: '"#"', paddingLeft: '2vh' }}>
        {channels.map((channel) => (
          <li
            key={channel.id}
            style={{ padding: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            className={channel.id === activeChannelId ? 'active' : ''}
            onClick={() => onSelect(channel.id)}
          >
            <span>{channel.name}</span>
            <ChannelManage
              onDelete={() => onDelete(channel.id)}
              onRename={() => onRename(channel.id)}
            />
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

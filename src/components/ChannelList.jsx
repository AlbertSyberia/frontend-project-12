import { useRef } from 'react';
import NewChannelForm from './NewChannelForm'

const ChannelList = ({ channels, activeChannelId, onSelect }) => {
  const dialogRef = useRef(null);
  return (
  <aside className="channel-list" style={{ backgroundColor: '#f8f9fa', width: '20%', borderRight: '1px solid #ddd', padding: '20px', borderTopLeftRadius: '10px', borderBottomLeftRadius: '10px'}}>
    <div style={{marginTop: '0', display: 'flex', justifyContent: 'space-between'}}>
      <h3 style={{marginTop: '0'}}>Каналы</h3>
      <span style={{marginTop: '0', cursor: 'pointer'}} onClick={() => dialogRef.current?.showModal()}>+</span>
    </div>

    <ul style={{ listStyleType: '"#"', paddingLeft: '2vh' }}>
      {channels.map((channel) => (
        <li
          key={channel.id}
          style={{ padding: '8px', cursor: 'pointer' }}
          className={channel.id === activeChannelId ? 'active' : ''}
          onClick={() => onSelect(channel.id)}
        >
          {channel.name}
        </li>
      ))}
    </ul>
    <dialog ref={dialogRef}>
      <NewChannelForm onClose={() => dialogRef.current?.close()} />
    </dialog>
  </aside>
);
}

export default ChannelList;

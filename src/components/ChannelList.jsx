
const ChannelList = ({ channels, activeChannelId, onSelect }) => (
  <aside className="channel-list" style={{ backgroundColor: '#f8f9fa', width: '20%', borderRight: '1px solid #ddd', padding: '20px', borderTopLeftRadius: '10px', borderBottomLeftRadius: '10px'}}>
    <h3 style={{marginTop: '0'}}>Каналы</h3>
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
  </aside>
);

export default ChannelList;

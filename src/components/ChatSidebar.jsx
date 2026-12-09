import ChannelList from './ChannelList';

export const ChatSidebar = ({ channels, activeChannelId, onSelect }) => (
  <ChannelList
    channels={channels}
    activeChannelId={activeChannelId}
    onSelect={onSelect}
  />
);
import { useEffect } from 'react';
import { useChatStore } from '../store/useChatStore';

export const useAutoSelectChannel = (channels) => {
  const activeChannelId = useChatStore((s) => s.activeChannelId);
  const setActiveChannel = useChatStore((s) => s.setActiveChannel);

  useEffect(() => {
    if (!activeChannelId && channels?.length) {
      const general = channels.find((c) => c.name.toLowerCase() === 'general');
      setActiveChannel(general?.id ?? channels[0].id);
    }
  }, [channels, activeChannelId, setActiveChannel]);

  return activeChannelId;
};
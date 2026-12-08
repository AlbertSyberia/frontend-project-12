
import { useQuery } from '@tanstack/react-query';
import { getChannels } from '../api/channels';
import { getMessages } from '../api/messages';

export const useChannels = (enabled) => useQuery({
  queryKey: ['channels'],
  queryFn: getChannels,
  enabled,
});

export const useMessages = (channelId, enabled) => useQuery({
  queryKey: ['messages', channelId],
  queryFn: () => getMessages(),
  enabled: Boolean(enabled && channelId),
  select: (data) => data.filter((m) => String(m.channelId) === String(channelId)),
});
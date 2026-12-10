import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteChannel, renameChannel } from '../api/channels';

export const useChannelMutations = ({
  channels,
  activeChannelId,
  setActiveChannel,
  setDeleteId,
  setRenameId,
}) => {
  const queryClient = useQueryClient();

  const removeChannel = useMutation({
    mutationFn: deleteChannel,
    onSuccess: async (_, removedId) => {
      queryClient.removeQueries({ queryKey: ['messages', removedId] });

      if (String(activeChannelId) === String(removedId)) {
        const remainingChannels = channels.filter((channel) => channel.id !== removedId);
        const defaultChannel = remainingChannels.find(
          (channel) => channel.name.toLowerCase() === 'general',
        );
        setActiveChannel(defaultChannel?.id ?? remainingChannels[0]?.id ?? null);
      }

      await queryClient.invalidateQueries({ queryKey: ['channels'] });
      setDeleteId(null);
    },
  });

  const patchChannel = useMutation({
    mutationFn: ({ id, name }) => renameChannel(id, { name }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['channels'] });
      setRenameId(null);
    },
  });

  return { removeChannel, patchChannel };
};

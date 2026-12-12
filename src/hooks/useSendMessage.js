
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createMessage } from '../api/messages';

export const useSendMessage = (channelId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => createMessage({ ...payload, channelId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', channelId] });
    },
  });
};
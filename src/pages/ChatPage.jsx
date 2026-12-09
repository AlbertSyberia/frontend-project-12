import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { isAuthorized } from '../api/auth';
import { deleteChannel, renameChannel } from '../api/channels';
import { useChannels } from '../hooks/useChat';
import { useChatStore } from '../store/useChatStore';
import { useAutoSelectChannel } from '../hooks/useAutoSelectChannel';
import { Loader } from '../components/Loader';
import ChannelList from '../components/ChannelList';
import { ChatMessagesPanel } from '../components/ChatMessagesPanel';
import { DeleteChannelModal } from '../components/DeleteChannelModal';
import { RenameChannelModal } from '../components/RenameChannelModal';

const ChatPage = () => {
  const authorized = isAuthorized();
  const setActiveChannel = useChatStore((s) => s.setActiveChannel);
  const queryClient = useQueryClient();

  const [deleteId, setDeleteId] = useState(null);
  const [renameId, setRenameId] = useState(null);

  const { isPending, isError, data: channels } = useChannels(authorized);
  const activeChannelId = useAutoSelectChannel(channels);

  const removeChannel = useMutation({
    mutationFn: deleteChannel,
    onSuccess: async (_, removedId) => {
      queryClient.removeQueries({ queryKey: ['messages', removedId] });

      if (String(activeChannelId) === String(removedId)) {
        const remainingChannels = channels.filter((channel) => channel.id !== removedId);
        const defaultChannel = remainingChannels.find(
          (channel) => channel.name.toLowerCase() === 'general'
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

  const deleteTarget = channels?.find((c) => c.id === deleteId);
  const renameTarget = channels?.find((c) => c.id === renameId);

  const openDeleteModal = (id) => {
    removeChannel.reset();
    setDeleteId(id);
  };

  const openRenameModal = (id) => {
    patchChannel.reset();
    setRenameId(id);
  };

  if (!authorized) return <Navigate to="/login" />;
  if (isPending) return <Loader />;
  if (isError) return <div>Не удалось загрузить каналы</div>;

  return (
    <div className="chat-page">
      <div className="chat-layout">
        <ChannelList
          channels={channels}
          activeChannelId={activeChannelId}
          onSelect={setActiveChannel}
          onDelete={openDeleteModal}
          onRename={openRenameModal}
          isManaging={removeChannel.isPending || patchChannel.isPending}
        />
        <main className="chat-main">
          {activeChannelId ? (
            <ChatMessagesPanel channelId={activeChannelId} authorized={authorized} />
          ) : (
            <div></div>
          )}
        </main>
      </div>

      <DeleteChannelModal
        channel={deleteTarget}
        opened={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => removeChannel.mutate(deleteId)}
        isPending={removeChannel.isPending}
        isError={removeChannel.isError}
      />

      <RenameChannelModal
        key={renameId ?? 'closed'}
        channel={renameTarget}
        opened={Boolean(renameId)}
        onClose={() => setRenameId(null)}
        onSubmit={(name) => patchChannel.mutate({ id: renameId, name })}
        isPending={patchChannel.isPending}
        isError={patchChannel.isError}
        channels={channels}
      />
    </div>
  );
};

export default ChatPage;
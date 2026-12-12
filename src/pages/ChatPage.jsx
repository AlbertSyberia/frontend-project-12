import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthorized } from '../api/auth';
import { useChannels } from '../hooks/useChat';
import { useChatStore } from '../store/useChatStore';
import { useAutoSelectChannel } from '../hooks/useAutoSelectChannel';
import { Loader } from '../components/Loader';
import ChannelList from '../components/ChannelList';
import { ChatMessagesPanel } from '../components/ChatMessagesPanel';
import { DeleteChannelModal } from '../components/DeleteChannelModal';
import { RenameChannelModal } from '../components/RenameChannelModal';
import { useChannelMutations } from '../hooks/useChannelMutations';
import { useTranslation } from 'react-i18next';
import { notifications } from '@mantine/notifications';

const ChatPage = () => {
  const { t } = useTranslation()
  const authorized = isAuthorized();
  const setActiveChannel = useChatStore((s) => s.setActiveChannel);
  const [deleteId, setDeleteId] = useState(null);
  const [renameId, setRenameId] = useState(null);

  const { isPending, isError, error, data: channels } = useChannels(authorized);
  
  useEffect(() => {
    if (!isError || !error) return;
    const errorKey = error.code === 'NETWORK_ERROR'
      ? 'errors.networkError'
      : 'errors.loadErrorChannel';
    notifications.show({
      message: t(errorKey),
      color: 'red',
    });
  }, [isError, error, t]);

  const activeChannelId = useAutoSelectChannel(channels);

  const { removeChannel, patchChannel } = useChannelMutations({
    channels: channels ?? [],
    activeChannelId,
    setActiveChannel,
    setDeleteId,
    setRenameId,
  });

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
  if (isError)  return <div></div>;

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
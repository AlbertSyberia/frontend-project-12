import { useState } from 'react';
import { useForm } from '@mantine/form';
import { Modal, TextInput, Group, Button } from '@mantine/core';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { notifications } from '@mantine/notifications';
import { yupResolver } from 'mantine-form-yup-resolver';

import { useChannels } from '../hooks/useChat';
import { isAuthorized } from '../api/auth';
import { createChannel } from '../api/channels';
import { useChatStore } from '../store/useChatStore';
import { validateChannelName } from '../utils/channelValidation';
import filter from '../utils/profanityFilter'

const NewChannelForm = ({ opened, onClose }) => {
  const { t } = useTranslation();
  const authorized = isAuthorized();
  const queryClient = useQueryClient();
  const { data: channels } = useChannels(authorized);
  const setActiveChannel = useChatStore((state) => state.setActiveChannel);
  const [isPending, setIsPending] = useState(false);

  const newChannel = useForm({
    mode: 'uncontrolled',
    initialValues: { nameChannel: '' },
    validate: yupResolver(validateChannelName(t, channels)),
  });

  const handleSubmit = newChannel.onSubmit(async (values) => {
    if (isPending) return;
    setIsPending(true);

    try {
      const created = await createChannel({ name: filter.clean(values.nameChannel.trim()) });

      await queryClient.invalidateQueries({ queryKey: ['channels'] });
      setActiveChannel(created.id);
      newChannel.reset();
      onClose?.();
      notifications.show({
        title: t('chatPage.completedCreate'),
        color: 'green',
      });
    } catch {
      newChannel.setFieldError('nameChannel', t('errors.createErrorChannel'));
    } finally {
      setIsPending(false);
    }
  });

  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!isPending) onClose();
      }}
      closeOnClickOutside={!isPending}
      closeOnEscape={!isPending}
      title={t('chatPage.addChannel')}
      centered
      transitionProps={{ duration: 0 }}
    >
      <form onSubmit={handleSubmit}>
        <TextInput
          label={t('chatPage.nameChannel')}
          key={newChannel.key('nameChannel')}
          {...newChannel.getInputProps('nameChannel')}
          disabled={isPending}
        />
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={onClose} disabled={isPending}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={isPending} disabled={isPending}>
            {t('common.send')}
          </Button>
        </Group>
      </form>
    </Modal>
  );
};

export default NewChannelForm;

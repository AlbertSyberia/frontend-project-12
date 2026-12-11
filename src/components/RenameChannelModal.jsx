import { useForm } from '@mantine/form';
import { Button, Group, Modal, Text, TextInput } from '@mantine/core';
import { validateChannelName } from '../utils/channelValidation';
import { useTranslation } from 'react-i18next';

export const RenameChannelModal = ({
  channel,
  channels = [],
  opened,
  onClose,
  onSubmit,
  isPending,
  isError,
}) => {
  const { t } = useTranslation();
  const form = useForm({
    mode: 'controlled',
    initialValues: { name: channel?.name ?? '' },
    validate: {
      name: validateChannelName( t, channels, channel?.id),
    },
  });

  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!isPending) onClose();
      }}
      closeOnClickOutside={!isPending}
      closeOnEscape={!isPending}
      title={t('chatPage.renameTitle')}
      centered
    >
      <form onSubmit={form.onSubmit(({ name }) => onSubmit(name.trim()))}>
        <TextInput
          label={t('chatPage.nameChannel')}
          disabled={isPending}
          data-autofocus
          {...form.getInputProps('name')}
        />
        {isError && <Text c="red" size="sm">{t('errors.renameError')}</Text>}
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={onClose} disabled={isPending}>{t('common.cancel')}</Button>
          <Button type="submit" loading={isPending} disabled={isPending}>{t('chatPage.rename')}</Button>
        </Group>
      </form>
    </Modal>
  );
};
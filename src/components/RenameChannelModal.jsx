import { useForm } from '@mantine/form';
import { Button, Group, Modal, Text, TextInput } from '@mantine/core';
import { validateChannelName } from '../utils/channelValidation';

export const RenameChannelModal = ({
  channel,
  channels = [],
  opened,
  onClose,
  onSubmit,
  isPending,
  isError,
}) => {
  const form = useForm({
    mode: 'controlled',
    initialValues: { name: channel?.name ?? '' },
    validate: {
      name: validateChannelName(channels, channel?.id),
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
      title="Переименовать канал"
      centered
    >
      <form onSubmit={form.onSubmit(({ name }) => onSubmit(name.trim()))}>
        <TextInput
          label="Название"
          disabled={isPending}
          data-autofocus
          {...form.getInputProps('name')}
        />
        {isError && <Text c="red" size="sm">Не удалось переименовать канал</Text>}
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={onClose} disabled={isPending}>Отмена</Button>
          <Button type="submit" loading={isPending} disabled={isPending}>Переименовать</Button>
        </Group>
      </form>
    </Modal>
  );
};
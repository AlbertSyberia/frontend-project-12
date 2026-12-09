import { Button, Group, Modal, Text } from '@mantine/core';

export const DeleteChannelModal = ({ channel, opened, onClose, onConfirm, isPending, isError }) => (
  <Modal
    opened={opened}
    onClose={() => {
      if (!isPending) onClose();
    }}
    closeOnClickOutside={!isPending}
    closeOnEscape={!isPending}
    title="Удалить канал?"
    centered
  >
    <Text mb="md">Канал «{channel?.name}» будет удалён безвозвратно.</Text>
    {isError && <Text c="red" size="sm" mb="md">Не удалось удалить канал</Text>}
    <Group justify="flex-end">
      <Button variant="default" onClick={onClose} disabled={isPending}>Отмена</Button>
      <Button color="red" onClick={onConfirm} loading={isPending} disabled={isPending}>Удалить</Button>
    </Group>
  </Modal>
);
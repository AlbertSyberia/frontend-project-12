import { useForm, hasLength, isNotEmpty } from '@mantine/form';
import { Button, Group, Modal, Text, TextInput } from '@mantine/core';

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
      name: (value) => {
        const trimmed = value.trim();
        const emptyError = isNotEmpty('Введите название канала')(trimmed);
        if (emptyError) return emptyError;

        const lengthError = hasLength(
          { min: 3, max: 20 },
          'Имя канала должно быть от 3 до 20 символов'
        )(trimmed);
        if (lengthError) return lengthError;

        const duplicate = channels.some(
          (item) => item.id !== channel?.id
            && item.name.trim().toLowerCase() === trimmed.toLowerCase()
        );
        return duplicate ? 'Канал с таким названием уже существует' : null;
      },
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
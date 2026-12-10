import { hasLength, isNotEmpty } from '@mantine/form';

export const validateChannelName = (channelsOrGetter = [], excludedId = null) => (value) => {
  const trimmed = value?.trim() ?? '';

  const emptyError = isNotEmpty('Введите название канала')(trimmed);
  if (emptyError) return emptyError;

  const lengthError = hasLength(
    { min: 3, max: 20 },
    'Имя канала должно быть от 3 до 20 символов',
  )(trimmed);
  if (lengthError) return lengthError;

  const channels = typeof channelsOrGetter === 'function'
    ? (channelsOrGetter() ?? [])
    : channelsOrGetter;

  const duplicate = channels.some((channel) =>
    channel.id !== excludedId
    && channel.name.trim().toLowerCase() === trimmed.toLowerCase()
  );

  return duplicate ? 'Канал с таким названием уже существует' : null;
};

import { hasLength, isNotEmpty } from '@mantine/form';

export const validateChannelName = (t, channelsOrGetter = [], excludedId = null) => (value) => {
  const trimmed = value?.trim() ?? '';

  const emptyError = isNotEmpty(t('chatPage.newChannel'))(trimmed);
  if (emptyError) return emptyError;

  const lengthError = hasLength(
    { min: 3, max: 20 },
    t('errors.lengthErrorChannel')
  )(trimmed);
  if (lengthError) return lengthError;

  const channels = typeof channelsOrGetter === 'function'
    ? (channelsOrGetter() ?? [])
    : channelsOrGetter;

  const duplicate = channels.some((channel) =>
    channel.id !== excludedId
    && channel.name.trim().toLowerCase() === trimmed.toLowerCase()
  );

  return duplicate ? t('errors.channelExists') : null;
};

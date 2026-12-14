import * as yup from 'yup';

export const validateChannelName = (t, channelsOrGetter = [], excludedId = null) => {
    
    const channels = typeof channelsOrGetter === 'function'
      ? channelsOrGetter() ?? []
      : channelsOrGetter;

    const channelSchema = yup.object({
    nameChannel: 
    yup.string()
    .trim()
    .min(3, t('errors.lengthErrorChannel'))
    .max(20, t('errors.lengthErrorChannel'))
    .required(t('chatPage.newChannel'))
    .test(
      'duplicate', 
      t('errors.channelExists'),
      (value) => {
        if (!value) return true;
        return !channels.some((channel) => 
          channel.id !== excludedId
          && channel.name.trim().toLowerCase() === value.toLowerCase()
        )
    }
    )
  })
  return channelSchema
};

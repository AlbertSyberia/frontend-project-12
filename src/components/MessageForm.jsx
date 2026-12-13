import { useForm } from '@mantine/form';
import { TextInput, Button, Group } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useTranslation } from 'react-i18next';
import filter from '../utils/profanityFilter';

const MessageForm = ({ onSubmit, isPending }) => {
  const { t } = useTranslation();
  
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: { text: '' },
    validate: {
      text: (value) => (value.trim().length ? null : t('errors.emptyMessage')),
    },
  });

  const handleSubmit = form.onSubmit(async (values) => {
    try {
      await onSubmit({ body: filter.clean(values.text.trim()) });
      form.reset();
    } catch (error) {
      notifications.show({
        message: t(
          error.code === 'NETWORK_ERROR'
            ? 'errors.networkError'
            : 'errors.generalError',
        ),
        color: 'red',
        id: 'send-message',
      });
    }
  });

  return (
    <div className="message-form-container">
      <form className="message-form" onSubmit={handleSubmit}>
        <Group className="message-form-group" align="flex-end" gap="sm">
          <TextInput
            key={form.key('text')}
            {...form.getInputProps('text')}
            label={t('chatPage.newMessage')}
            placeholder={t('chatPage.input')}
            style={{ flex: 1 }}
          />
          <Button type="submit" aria-label={t('common.send')} loading={isPending}>
            +
          </Button>
        </Group>
      </form>
    </div>
  );
};

export default MessageForm;

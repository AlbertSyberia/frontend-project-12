import { useForm } from '@mantine/form';
import { Button, TextInput, Group } from '@mantine/core';
import { useTranslation } from 'react-i18next';

const MessageForm = ({ channelId, onSubmit, isPending, isError }) => {
  const { t } = useTranslation();

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: { text: '' },
    validate: {
      text: (value) => (value.trim().length ? null : ''),
    },
  });

  const handleSubmit = form.onSubmit(async (values) => {
    try {
      await onSubmit({ body: values.text, channelId });
      form.reset();
    } catch {
      // Keep the text in the form so it can be retried.
    }
  });

  return (
    <div className="message-form-container">
      <form className="message-form" onSubmit={handleSubmit}>
        <Group className="message-form-group" align="flex-end" gap="sm">
          <TextInput
            key={form.key('text')}
            {...form.getInputProps('text')}
            placeholder={t('chatPage.input')}
            disabled={isPending}
            style={{ flex: 1 }}
          />
          <Button type="submit" style={{cursor: 'pointer', position: 'absolute', right: 0}} loading={isPending}>
            &gt;
          </Button>
        </Group>
        {isError && <div>{t('errors.generalError')}</div>}
      </form>
    </div>
  );
};

export default MessageForm;

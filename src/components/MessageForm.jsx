import { useForm } from '@mantine/form';
import { Button, TextInput, Group, Box} from '@mantine/core';

const MessageForm = ({ channelId, onSubmit, isPending, isError }) => {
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
    <Box style={{ display: 'flex', width: '100vh', position: 'absolute', bottom: '0', padding: '4vh 5vh' }}>
    <form onSubmit={handleSubmit}>
      <Group align="flex-end" gap="sm">
        <TextInput
          key={form.key('text')}
          {...form.getInputProps('text')}
          placeholder="Введите сообщение"
          disabled={isPending}
          style={{ flex: 1 }}
        />
        <Button type="submit" style={{cursor: 'pointer'}} loading={isPending}>
          Отправить
        </Button>
      </Group>
        {isError && <div>Message not sent. Check network connection.</div>}
    </form>
    </Box>
  );
};

export default MessageForm;

import { useRef, useEffect, useState } from 'react';
import { useForm, hasLength, isNotEmpty } from '@mantine/form';
import { Button, TextInput, Group, Box } from '@mantine/core';
import { useQueryClient } from '@tanstack/react-query';

import { useChannels } from '../hooks/useChat';
import { isAuthorized } from '../api/auth';
import { createChannel } from '../api/channels';
import { useChatStore } from '../store/useChatStore';

function NewChannelForm({ onClose }) {
    const authorized = isAuthorized();
    const queryClient = useQueryClient();
    const { data: channels } = useChannels(authorized);
    const setActiveChannel = useChatStore((state) => state.setActiveChannel);
    const [isPending, setIsPending] = useState(false);

    const channelsRef = useRef(null);

    useEffect(() => {
        channelsRef.current = channels;
    }, [channels]);

    const newChannel = useForm({
        mode: 'uncontrolled',
        initialValues: {
            nameChannel: '',
        },
        validate: {
            nameChannel: (value) => {
                const trimmed = value?.trim() ?? '';

                const notEmptyError = isNotEmpty('Введите название канала')(trimmed);
                if (notEmptyError) return notEmptyError;

                const lengthError = hasLength(
                    { min: 3, max: 20 },
                    'Имя канала должно быть от 3 до 20 символов'
                )(trimmed);
                if (lengthError) return lengthError;

                const channels = channelsRef.current;
                if (channels == null) return null;

                const duplicate = channels.some(
                    (channel) => channel.name.trim().toLowerCase() === trimmed.toLowerCase()
                );
                return duplicate
                    ? 'Канал с таким названием уже существует'
                    : null;
            },
        },
    });

    
    const handleCancel = () => {
        newChannel.reset();
        onClose?.();
    };

    const handleSubmit = newChannel.onSubmit(async (values) => {
        if (isPending) return;
        setIsPending(true);

        try {
            const created = await createChannel({ name: values.nameChannel.trim() });

            await queryClient.invalidateQueries({ queryKey: ['channels'] });
            setActiveChannel(created.id);
            newChannel.reset();
            onClose?.();
        } catch {
            newChannel.setFieldError('nameChannel', 'Не удалось создать канал');
        } finally {
            setIsPending(false);
        }
    });


    return (
        <Box>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Добавить канал</span>
                <button
                    type="button"
                    aria-label="Закрыть"
                    disabled={isPending}
                    style={{ cursor: 'pointer' }}
                    onClick={handleCancel}
                >
                    &#10006;
                </button>
            </div>
            <form onSubmit={handleSubmit}>
                <TextInput
                    label="Имя канала"
                    key={newChannel.key('nameChannel')}
                    {...newChannel.getInputProps('nameChannel')}
                    disabled={isPending}
                />
                <Group justify="flex-end" mt="md">
                    <Button type="button" style={{ cursor: 'pointer' }} variant="default" onClick={handleCancel} disabled={isPending}>
                        Отменить
                    </Button>
                    <Button type="submit" style={{ cursor: 'pointer' }} loading={isPending} disabled={isPending}>Отправить</Button>
                </Group>
            </form>
        </Box>
    );
}

export default NewChannelForm;

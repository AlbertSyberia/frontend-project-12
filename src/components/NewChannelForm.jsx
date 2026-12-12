import { useState } from 'react';
import { useForm } from '@mantine/form';
import { Button, TextInput, Group, Box } from '@mantine/core';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { notifications } from '@mantine/notifications';

import { useChannels } from '../hooks/useChat';
import { isAuthorized } from '../api/auth';
import { createChannel } from '../api/channels';
import { useChatStore } from '../store/useChatStore';
import { validateChannelName } from '../utils/channelValidation';
import filter from 'leo-profanity';

filter.loadDictionary('ru');

function NewChannelForm({ onClose }) {
    const { t } = useTranslation();
    const authorized = isAuthorized();
    const queryClient = useQueryClient();
    const { data: channels } = useChannels(authorized);
    const setActiveChannel = useChatStore((state) => state.setActiveChannel);
    const [isPending, setIsPending] = useState(false);

    const newChannel = useForm({
        mode: 'uncontrolled',
        initialValues: {
            nameChannel: '',
        },
        validate: {
            nameChannel: validateChannelName(t, channels),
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
            const created = await createChannel({ name: filter.clean(values.nameChannel.trim()) });

            await queryClient.invalidateQueries({ queryKey: ['channels'] });
            setActiveChannel(created.id);
            newChannel.reset();
            onClose?.();
            notifications.show({
                title: t('chatPage.completedCreate'),
                color: 'green'
            })
        } catch {
            newChannel.setFieldError('nameChannel', t('errors.createErrorChannel'));
        } finally {
            setIsPending(false);
        }
    });


    return (
        <Box>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{t('chatPage.addChannel')}</span>
                <button
                    type="button"
                    className ="control-btn"
                    disabled={isPending}
                    onClick={handleCancel}
                >
                    &#10006;
                </button>
            </div>
            <form onSubmit={handleSubmit}>
                <TextInput
                    label={t('chatPage.nameChannel')}
                    key={newChannel.key('nameChannel')}
                    {...newChannel.getInputProps('nameChannel')}
                    disabled={isPending}
                />
                <Group justify="flex-end" mt="md">
                    <Button type="button" style={{ cursor: 'pointer' }} variant="default" onClick={handleCancel} disabled={isPending}>
                        {t('common.cancel')}
                    </Button>
                    <Button type="submit" style={{ cursor: 'pointer' }} loading={isPending} disabled={isPending}>
                        {t('common.send')}
                    </Button>
                </Group>
            </form>
        </Box>
    );
}

export default NewChannelForm;

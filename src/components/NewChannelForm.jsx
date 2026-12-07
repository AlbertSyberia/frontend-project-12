import { useForm, hasLength, isNotEmpty } from '@mantine/form';
import { Button, TextInput, Group, Box} from '@mantine/core';
import {useChannels} from '../hooks/useChat';
import { isAuthorized } from '../api/auth';

function NewChannelForm (props) {
    const nameChat = props.nameChat
    const authorized = isAuthorized();
    const { data: channels } = useChannels(authorized);

    const hasOtherChannel = channels?.some((channel) => channel.name === nameChat)
    
    const newChannel = useForm({
        mode: 'uncontrolled',
        initialValues: {
            nameChannel: '',
        },
        validate: {
            nameChannel: [
                isNotEmpty('Введите название канала'),
                hasLength({ min: 3, max: 20 }, 'Имя канала должно быть от 3 до 30 символов'),
            ]
        }
    })
}

export default NewChannelForm
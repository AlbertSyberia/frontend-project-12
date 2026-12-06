import { Navigate } from 'react-router-dom';
import { useForm } from '@mantine/form';
import { TextInput, PasswordInput, Button, Group, Box } from '@mantine/core';
import { sendingRegistration, isAuthorized } from '../api/auth'


function RegistrationForm () {

    const authorized = isAuthorized();

    const formRegistration = useForm({
        mode: 'uncontrolled',
        initialValues: {
            username: '',
            password: '',
            confirmPassword: ''
        },
        validate: {
            username: (value) => (value.trim().length > 0 ? null : 'От 3 до 20 символов'),
            password: (value) => (value.length >= 5 ? null : 'Не менее 5 символов'),
            confirmPassword: (value, values ) => (value !==  values.password? 'Пароли должны совпадать' : null )
        },
    })

    if (authorized) return <Navigate to="/" />;

    return(
        <Box style={{padding: '10vh 60vh'}}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70vh', width: '100vh', border: '2px solid #ddd', padding: '8px'}}>
            <h1>Регистрация</h1>
            <form onSubmit={formRegistration.onSubmit(async (values) => sendingRegistration(values))}>

                <TextInput 
                    label="Имя пользователя"
                    key={formRegistration.key('username')}
                    {...formRegistration.getInputProps('username')}
                />

                <PasswordInput
                    label="Пароль"
                    key={formRegistration.key('password')}
                    {...formRegistration.getInputProps('password')}
                />

                <PasswordInput
                    label="Подтвердите пароль"
                    key={formRegistration.key('confirmPassword')}
                    {...formRegistration.getInputProps('confirmPassword')}
                />

                <Group justify="center" mt="md">
                    <Button type="submit" loading={formRegistration.submitting}>Зарегистрироваться</Button>
                </Group>
            </form>
        </div>
        </Box>
    )
}

export default RegistrationForm
import { useForm } from '@mantine/form';
import { TextInput, Button, Group } from '@mantine/core';
import { sendingLogin } from '../api/auth'

function LoginForm() {
  const authorization = useForm({
    mode: 'uncontrolled',
    initialValues: {
      name: '',
      password: ''
    },
    validate: {
      name: (value) => (value.trim().length > 0 ? null : 'Введите имя'),
      password: (value) => (value.length >= 6 ? null : 'Минимум 6 символов'),
    },
  })
  
  return(
    <form onSubmit={authorization.onSubmit((values) => sendingLogin(values))}>
      <TextInput
        label="Ваш ник"
        key={authorization.key('name')}
        {...authorization.getInputProps('name')}
      />
      <TextInput
        label="Пароль"
        type="password"
        key={authorization.key('password')}
        {...authorization.getInputProps('password')}
      />
      <Group mt="md">
        <Button type="submit">Войти</Button>
      </Group>
    </form>
  )
}

export default LoginForm;
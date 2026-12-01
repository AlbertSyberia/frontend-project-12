import { useForm } from '@mantine/form';
import { TextInput, Button, Group } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { sendingAuth } from '../api/auth'


function LoginForm() {
  const navigate = useNavigate()
  
  const authorization = useForm({
    mode: 'uncontrolled',
    initialValues: {
      username: '',
      password: ''
    },
    validate: {
      username: (value) => (value.trim().length > 0 ? null : 'Введите имя'),
      password: (value) => (value.length >= 5 ? null : 'Минимум 5 символов'),
    },
  })
  
  return(
    <form
      onSubmit={authorization.onSubmit(async (values) => {
        try {
          await sendingAuth(values)
          navigate('/')
        } catch {
          authorization.setErrors({ password: 'Неверный логин или пароль' })
        }
      })}
    >
      <TextInput
        label="Ваш ник"
        key={authorization.key('username')}
        {...authorization.getInputProps('username')}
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
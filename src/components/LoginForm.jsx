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
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh'}}>
    <h1>Вход</h1>
    <form
      onSubmit={authorization.onSubmit(async (values) => {
        try {
          await sendingAuth(values)
          authorization.reset()
          navigate('/')
        } catch (error) {
          if (error.status === 401 || error.status === 400) {
            authorization.setFieldError('password', 'Неверные имя пользователя или пароль')
          } else {
            console.error(error)
            authorization.setFieldError('password', 'Ошибка сети, попробуйте позже')
          }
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

      <Group justify="center" mt="md">
        <Button type="submit" loading={authorization.submitting}>Войти</Button>
      </Group>
    </form>
    </div>
  )
}

export default LoginForm;
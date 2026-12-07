import { useForm } from '@mantine/form';
import { Link } from 'react-router-dom';
import { TextInput, Button, Group, Box } from '@mantine/core';
import { useNavigate, Navigate} from 'react-router-dom';
import { sendingAuth } from '../api/auth'
import { isAuthorized } from '../api/auth';

function LoginForm() {
  const authorized = isAuthorized();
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

  if (authorized) return <Navigate to="/" />;
  
  return(
    <Box style={{  height: '100%', width: '100%', padding: '5vh 30vh', borderRadius: '10px' }}>
    <div style={{ border: '2px solid #ddd', padding: '8px'}}>
      <form
        style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',}}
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
      <h1>Вход</h1>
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
    <footer style={{margin: '5vh 0', borderTop: '1px solid #ddd', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',}}>
      <span>Нет аккаунта?<Link to="/signup">Регистрация</Link></span>
    </footer>
    </div>
    </Box>
  )
}

export default LoginForm;
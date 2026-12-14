import { useState } from 'react';
import { useForm } from '@mantine/form';
import { Link, useNavigate, Navigate  } from 'react-router-dom';
import { TextInput, Button, Group, Box, Text } from '@mantine/core';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import { yupResolver } from 'mantine-form-yup-resolver';
import { sendingAuth, isAuthorized } from '../api/auth';

function LoginForm() {
  const authorized = isAuthorized();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [serverError, setServerError] = useState(null);

  const authorizationSchema = yup.object({
    username: yup.string().trim().required(t('errors.required')),
    password: yup.string().trim().required(t('errors.required')),
  })

const authorization = useForm({
  mode: 'uncontrolled',
  initialValues: {
    username: '',
    password: '',
  },

  validate: yupResolver(authorizationSchema),
  onValuesChange: () => setServerError(null),
});

 
  if (authorized) return <Navigate to="/" />;

  return (
    <Box className="auth-page">
      <div className="auth-card">
        <form
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onSubmit={authorization.onSubmit(async (values) => {
            try {
              await sendingAuth(values);
              authorization.reset();
              navigate('/');
            } catch (error) {
              if (error.status === 401 || error.status === 400) {
                setServerError(t('errors.loginError'));
              } else if (error.code === 'NETWORK_ERROR') {
                setServerError(t('errors.networkError'));
              } else {
                console.error(error);
                setServerError(t('errors.generalError'));
              }
            }
          })}
        >
          <h1>{t('login.title')}</h1>

          <TextInput
            label={t('login.user')}
            key={authorization.key('username')}
            {...authorization.getInputProps('username')}
          />
          <TextInput
            label={t('login.password')}
            type="password"
            key={authorization.key('password')}
            {...authorization.getInputProps('password')}
          />

          {serverError && (
            <Text c="red" size="sm" mt="sm">
              {serverError}
            </Text>
          )}

          <Group justify="center" mt="md">
            <Button type="submit" loading={authorization.submitting}>
              {t('login.title')}
            </Button>
          </Group>
        </form>

        <footer
          style={{
            margin: '5vh 0',
            borderTop: '1px solid #ddd',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span>
            {t('common.notAccount')}
            <Link to="/signup">{t('registration.titleReg')}</Link>
          </span>
        </footer>
      </div>
    </Box>
  );
}

export default LoginForm;

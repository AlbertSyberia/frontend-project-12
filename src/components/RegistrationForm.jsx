import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useForm } from '@mantine/form';
import { TextInput, PasswordInput, Button, Group, Box,Alert } from '@mantine/core';
import { sendingRegistration } from '../api/auth';
import { useAuthStore } from '../store/useAuthStore';

function RegistrationForm() {
  const authorized = useAuthStore((state) => Boolean(state.token));

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const formRegistration = useForm({
    mode: 'uncontrolled',
    initialValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
    validate: {
      username: (value) =>
        value.trim().length >= 3 && value.trim().length <= 20
          ? null
          : 'От 3 до 20 символов',
      password: (value) => (value.length >= 6 ? null : 'Не менее 6 символов'),
      confirmPassword: (value, values) =>
        value === values.password ? null : 'Пароли должны совпадать',
    },
  });

  const handleSubmit = async (values) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await sendingRegistration({
        username: values.username.trim(),
        password: values.password,
      });
    } catch (e) {
      if (e.status === 409) {
        formRegistration.setFieldError(
          'username',
          'Пользователь с таким логином уже существует',
        );
      } else {
        setSubmitError(e.message ?? 'Произошла ошибка, попробуйте позже');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (authorized) return <Navigate to="/" />;

  return (
    <Box className="auth-page">
      <div className="auth-card registration-card">
        <h1>Регистрация</h1>

        <form onSubmit={formRegistration.onSubmit(handleSubmit)}>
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
            label="Подтверждение пароля"
            key={formRegistration.key('confirmPassword')}
            {...formRegistration.getInputProps('confirmPassword')}
          />

          <Group justify="center" mt="md">
            <Button type="submit" loading={submitting}>
              Зарегистрироваться
            </Button>
          </Group>
          {submitError && (
            <Alert color="red" mt="md">
              {submitError}
            </Alert>
          )}
        </form>
      </div>
    </Box>
  );
}

export default RegistrationForm;

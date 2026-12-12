import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useForm } from '@mantine/form';
import { TextInput, PasswordInput, Button, Group, Box,Alert } from '@mantine/core';
import { sendingRegistration } from '../api/auth';
import { useAuthStore } from '../store/useAuthStore';
import { useTranslation } from 'react-i18next';

function RegistrationForm() {
  const authorized = useAuthStore((state) => Boolean(state.token));
  const { t } = useTranslation();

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
      username: (value) => {
        const username = value.trim();
        if (!username) return t('errors.required');
        return username.length >= 3 && username.length <= 20
          ? null
          : t('errors.lengthUserName');
      },
      password: (value) => {
        if (!value) return t('errors.required');
        return value.length >= 6 ? null : t('errors.lengthErrorPassword');
      },
      confirmPassword: (value, values) => {
        if (!value) return t('errors.required');
        return value === values.password ? null : t('errors.notConfirmPassword');
      },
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
          t('errors.userExists'),
        );
      } else if (e.code === 'MISSING_AUTH_TOKEN') {
        setSubmitError(t('errors.missingAuthToken'));
      } else if (e.code === 'NETWORK_ERROR') {
        setSubmitError(t('errors.networkError'));
      } else {
        setSubmitError(t('errors.generalError'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (authorized) return <Navigate to="/" />;

  return (
    <Box className="auth-page">
      <div className="auth-card registration-card">
        <h1>{t('registration.titleReg')}</h1>

        <form onSubmit={formRegistration.onSubmit(handleSubmit)}>
          <TextInput
            label={t('registration.userName')}
            key={formRegistration.key('username')}
            {...formRegistration.getInputProps('username')}
          />

          <PasswordInput
            label={t('login.password')}
            key={formRegistration.key('password')}
            {...formRegistration.getInputProps('password')}
          />

          <PasswordInput
            label={t('registration.confirmPassword')}
            key={formRegistration.key('confirmPassword')}
            {...formRegistration.getInputProps('confirmPassword')}
          />

          <Group justify="center" mt="md">
            <Button type="submit" loading={submitting}>
              {t('registration.registrationBtn')}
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

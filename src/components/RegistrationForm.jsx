import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useForm } from '@mantine/form';
import { TextInput, PasswordInput, Button, Group, Box,Alert } from '@mantine/core';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import { yupResolver } from 'mantine-form-yup-resolver';

import { sendingRegistration } from '../api/auth';
import { useAuthStore } from '../store/useAuthStore';


function RegistrationForm() {
  const authorized = useAuthStore((state) => Boolean(state.token));
  const { t } = useTranslation();

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const registrationSchema = yup.object({
    username: 
      yup.string()
      .trim()
      .min(3, t('errors.lengthUserName'))
      .max(20, t('errors.lengthUserName'))
      .required(t('errors.required')),
    password:
      yup.string()
      .trim()
      .min(6, t('errors.lengthErrorPassword'))
      .required(t('errors.required')),
    confirmPassword:
      yup.string()
      .trim()
      .required(t('errors.required'))
      .oneOf([yup.ref('password')], t('errors.notConfirmPassword')),
  })

  const formRegistration = useForm({
    mode: 'uncontrolled',
    initialValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
    validate: yupResolver(registrationSchema)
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

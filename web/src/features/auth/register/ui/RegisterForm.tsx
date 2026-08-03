'use client';

import { useMemo, useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import type { FormsDictionary } from '@/shared/config/i18n/dictionary';
import {
  createRegisterSchema,
  type RegisterFormValues,
} from '../model/register-schema';
import { FormShell } from '@/shared/ui/form-shell';
import { Field, FieldLabel } from '@/shared/ui/field';
import { Language } from '@/shared/config/i18n/config';
import { registerUser } from '../api/register-user';
import { getApiErrorCode } from '@/shared/api/get-api-error-code';
import { getApiMessage } from '@/shared/api/get-api-message';
import { useRouter } from 'next/navigation';
import { GoogleRegisterButton } from './GoogleRegisterButton';
import { FormErrorField } from '@/shared/ui/form-error-field';

type RegisterFormProps = {
  langStrings: FormsDictionary;
  lang: Language;
};

// Constants moved outside component
const REGISTRATION_SUCCESS_KEY = 'registrationSuccess';
const SUCCESS_CODE = 'USER_REGISTRATION_SUCCESSFUL';
const EMAIL_IN_USE_CODE = 'USER_REGISTRATION_EMAIL_IN_USE';

export const RegisterForm = ({ langStrings, lang }: RegisterFormProps) => {
  const schema = useMemo(
    () => createRegisterSchema(langStrings),
    [langStrings],
  );

  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registerError, setRegisterError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { common, registration, api } = langStrings;

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
  } = form;

  const handleRegistrationSuccess = useCallback(() => {
    try {
      sessionStorage.setItem(REGISTRATION_SUCCESS_KEY, '1');
    } catch (error) {
      // SessionStorage might not be available in some environments
      console.warn('Could not set sessionStorage:', error);
    }
    router.push(`/${lang}/registracija/pasto-patvirtinimas`);
  }, [router, lang]);

  const onSubmit = useCallback(
    async (values: RegisterFormValues) => {
      // Clear previous errors
      setRegisterError('');
      setIsSubmitting(true);

      try {
        const { firstName, email, password } = values;

        const res = await registerUser({
          firstName,
          email,
          password,
          lang,
        });

        // Check for successful registration
        if (res?.code === SUCCESS_CODE) {
          handleRegistrationSuccess();
          return;
        }

        // Handle unexpected success responses
        console.warn('Unexpected success response code:', res?.code);
        setRegisterError(getApiMessage('UNEXPECTED_RESPONSE', api));
      } catch (error) {
        const code = getApiErrorCode(error);

        // Handle specific error codes
        if (code === EMAIL_IN_USE_CODE) {
          setError(
            'email',
            {
              type: 'server',
              message: getApiMessage(code, api),
            },
            { shouldFocus: true },
          );
          return; // Don't show general error message
        }

        // Handle missing response code (from Axios error without data)
        if (code === 'MISSING_RESPONSE_CODE') {
          console.warn('API response missing code!');
          setRegisterError(getApiMessage('MISSING_RESPONSE_CODE', api));
          return;
        }

        // Handle network errors (Axios errors without response)
        if (code === 'UNKNOWN_ERROR') {
          setRegisterError(getApiMessage('NETWORK_ERROR', api));
          return;
        }

        // Handle all other error codes
        const errorMessage = getApiMessage(code, api);
        setRegisterError(errorMessage || getApiMessage('UNKNOWN_ERROR', api));
      } finally {
        setIsSubmitting(false);
      }
    },
    [lang, api, setError, handleRegistrationSuccess],
  );

  const handleGoogleLoadingStart = useCallback(() => {
    setIsSubmitting(true);
  }, []);

  const handleGoogleLoadingComplete = useCallback(() => {
    setIsSubmitting(false);
  }, []);

  const footer = (
    <p className="text-sm text-slate-300">
      {common.login_question}{' '}
      <Link
        href={`/${lang}/prisijungimas`}
        className="font-semibold text-red-300 underline-offset-4 hover:text-red-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800"
      >
        {common.login_link}
      </Link>
    </p>
  );

  return (
    <FormShell headerLabel={registration.title} footer={footer}>
      <GoogleRegisterButton
        onLoadingStart={handleGoogleLoadingStart}
        onLoadingComplete={handleGoogleLoadingComplete}
        isDisabled={isSubmitting}
        pleaseWait={common.please_wait_message}
      />

      <div className="mb-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-slate-600" />
        <span className="text-xs font-semibold uppercase text-slate-400">
          {registration.divider_or}
        </span>
        <span className="h-px flex-1 bg-slate-600" />
      </div>

      {/* Error summary with proper accessibility */}
      {registerError && (
        <div role="alert" className="text-center font-semibold text-red-300">
          {registerError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field data-invalid={!!errors.firstName}>
          <FieldLabel htmlFor="firstName">{common.input_name_label}</FieldLabel>
          <Input
            className="form-input"
            id="firstName"
            type="text"
            autoComplete="given-name"
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            disabled={isSubmitting}
            {...register('firstName')}
          />
          {errors.firstName && (
            <FormErrorField id="firstName-error" err={[errors.firstName]} />
          )}
        </Field>

        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">{common.input_email_label}</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            disabled={isSubmitting}
            {...register('email')}
          />
          {errors.email && (
            <FormErrorField id="email-error" err={[errors.email]} />
          )}
        </Field>

        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">
            {common.input_password_label}
          </FieldLabel>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? 'password-error' : undefined}
              className="pr-11"
              disabled={isSubmitting}
              {...register('password')}
            />
            <button
              type="button"
              aria-label={
                showPassword
                  ? common.hide_password_label
                  : common.show_password_label
              }
              aria-pressed={showPassword}
              onClick={() => setShowPassword((value) => !value)}
              disabled={isSubmitting}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" className="size-4" />
              ) : (
                <Eye aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <FormErrorField id="password-error" err={[errors.password]} />
          )}
        </Field>

        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor="confirmPassword">
            {common.input_confirm_password_label}
          </FieldLabel>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              aria-invalid={!!errors.confirmPassword}
              aria-describedby={
                errors.confirmPassword ? 'confirmPassword-error' : undefined
              }
              className="pr-11"
              disabled={isSubmitting}
              {...register('confirmPassword')}
            />
            <button
              type="button"
              aria-label={
                showConfirmPassword
                  ? common.hide_password_label
                  : common.show_password_label
              }
              aria-pressed={showConfirmPassword}
              onClick={() => setShowConfirmPassword((value) => !value)}
              disabled={isSubmitting}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {showConfirmPassword ? (
                <EyeOff aria-hidden="true" className="size-4" />
              ) : (
                <Eye aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <FormErrorField
              id="confirmPassword-error"
              err={[errors.confirmPassword]}
            />
          )}
        </Field>

        <Button
          type="submit"
          className="w-full"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          <span aria-live="polite" aria-atomic="true">
            {isSubmitting
              ? common.please_wait_message
              : registration.submit_button}
          </span>
        </Button>
      </form>
    </FormShell>
  );
};

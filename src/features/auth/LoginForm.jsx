import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, FormField, Input } from '@/components/ui';
import { ROUTES } from '@/config/routes';
import { loginSchema } from './loginSchema';
import { useAuthStore } from './useAuthStore';

export function LoginForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  // გვერდიდან გასვლისას ძველ შეცდომას ვასუფთავებთ
  useEffect(() => clearError, [clearError]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (credentials) => {
    const success = await login(credentials);
    // ვბრუნდებით იქ, საითაც მომხმარებელი მიდიოდა; replace - „უკან“ ლოგინზე არ დააბრუნებს
    if (success) navigate(location.state?.from?.pathname ?? ROUTES.ADMIN, { replace: true });
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField label={t('auth.email')} error={errors.email}>
        <Input
          type="email"
          autoComplete="username"
          aria-invalid={!!errors.email}
          {...register('email')}
        />
      </FormField>

      <FormField label={t('auth.password')} error={errors.password}>
        <Input
          type="password"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          {...register('password')}
        />
      </FormField>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300"
        >
          {t(error)}
        </p>
      )}

      <Button type="submit" isLoading={isLoading} className="w-full">
        {t('auth.submit')}
      </Button>
    </form>
  );
}

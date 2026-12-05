import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, FormField, Input } from '@/components/ui';
import { ROUTES } from '@/config/routes';
import { loginSchema } from '../schemas/loginSchema';
import { useAuthStore } from '../store/useAuthStore';

export function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  // Старая ошибка не должна «висеть», когда пользователь вернулся на страницу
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
    if (success) {
      // ProtectedRoute запомнил, куда пользователь шёл до логина (state.from).
      // replace: страница логина не останется в истории — «Назад» не вернёт на неё.
      navigate(location.state?.from?.pathname ?? ROUTES.ADMIN, { replace: true });
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField label="ელ-ფოსტა" error={errors.email}>
        <Input
          type="email"
          autoComplete="username"
          aria-invalid={!!errors.email}
          {...register('email')}
        />
      </FormField>

      <FormField label="პაროლი" error={errors.password}>
        <Input
          type="password"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          {...register('password')}
        />
      </FormField>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <Button type="submit" isLoading={isLoading} className="w-full">
        შესვლა
      </Button>
    </form>
  );
}

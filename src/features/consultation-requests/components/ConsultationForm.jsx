import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSearchParams } from 'react-router-dom';
import { Button, FormField, Input, Select, Textarea } from '@/components/ui';
import { SEGMENTS } from '@/config/segments';
import { useProductList } from '@/features/products';
import { createRequest } from '../api/requestsApi';
import { REQUEST_STATUS } from '../constants';
import { consultationSchema } from '../schemas/consultationSchema';

const EMPTY_FORM = {
  companyName: '',
  companyCode: '',
  segment: '',
  area: '',
  productId: '',
  contactPerson: '',
  phone: '',
  email: '',
  message: '',
  consent: false,
};

/**
 * Форма заявки на консультацию / замер.
 *
 * Состояние формы живёт в react-hook-form, а НЕ в Zustand: оно нужно только
 * этому компоненту. В Zustand кладём то, что нужно нескольким местам.
 */
export function ConsultationForm() {
  const [searchParams] = useSearchParams();
  const products = useProductList();
  const [submitStatus, setSubmitStatus] = useState({ type: 'idle', message: '' });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(consultationSchema),
    // onTouched: ошибка появляется после того, как пользователь ушёл с поля,
    // а не на первой же букве — так форма не «кричит» раньше времени
    mode: 'onTouched',
    defaultValues: {
      ...EMPTY_FORM,
      // Переход из калькулятора: /consultation?productId=3&area=10.00
      productId: searchParams.get('productId') ?? '',
      area: searchParams.get('area') ?? '',
    },
  });

  // Как в калькуляторе: продукты приходят позже формы — синхронизируем <select>
  useEffect(() => {
    if (products.length > 0) setValue('productId', getValues('productId'));
  }, [products, setValue, getValues]);

  const onSubmit = async (formData) => {
    // consent нужен только для проверки — в базу его не сохраняем
    // eslint-disable-next-line no-unused-vars
    const { consent, ...request } = formData;

    try {
      await createRequest({
        ...request,
        status: REQUEST_STATUS.NEW,
        createdAt: new Date().toISOString(),
      });
      setSubmitStatus({ type: 'success', message: '' });
      reset(EMPTY_FORM);
    } catch (error) {
      setSubmitStatus({ type: 'error', message: error.message });
    }
  };

  if (submitStatus.type === 'success') {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <p className="text-4xl">✓</p>
        <h2 className="mt-2 text-xl font-semibold text-green-800">განაცხადი მიღებულია!</h2>
        <p className="mt-2 text-green-700">
          ჩვენი მენეჯერი დაგიკავშირდებათ 24 საათის განმავლობაში.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setSubmitStatus({ type: 'idle', message: '' })}
        >
          ახალი განაცხადი
        </Button>
      </div>
    );
  }

  return (
    // noValidate — отключаем встроенные подсказки браузера, проверяет Yup
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6"
    >
      <fieldset className="space-y-4">
        <legend className="mb-2 text-lg font-semibold text-slate-900">კომპანია</legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="კომპანიის სახელი" error={errors.companyName} required>
            <Input aria-invalid={!!errors.companyName} {...register('companyName')} />
          </FormField>
          <FormField
            label="საიდენტიფიკაციო კოდი"
            error={errors.companyCode}
            hint="9 ციფრი"
            required
          >
            <Input
              inputMode="numeric"
              maxLength={9}
              aria-invalid={!!errors.companyCode}
              {...register('companyCode')}
            />
          </FormField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="სეგმენტი" error={errors.segment} required>
            <Select aria-invalid={!!errors.segment} {...register('segment')}>
              <option value="">— აირჩიეთ —</option>
              {SEGMENTS.map((segment) => (
                <option key={segment.id} value={segment.id}>
                  {segment.name}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label="სავარაუდო ფართობი (მ²)" error={errors.area} required>
            <Input type="number" step="0.1" aria-invalid={!!errors.area} {...register('area')} />
          </FormField>
        </div>

        <FormField label="სასურველი ფირი" hint="არასავალდებულო">
          <Select {...register('productId')}>
            <option value="">— ჯერ არ ვიცი —</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </Select>
        </FormField>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="mb-2 text-lg font-semibold text-slate-900">საკონტაქტო პირი</legend>

        <FormField label="სახელი, გვარი" error={errors.contactPerson} required>
          <Input aria-invalid={!!errors.contactPerson} {...register('contactPerson')} />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="ტელეფონი" error={errors.phone} hint="5XX XX XX XX" required>
            <Input
              type="tel"
              placeholder="+995 5__ __ __ __"
              aria-invalid={!!errors.phone}
              {...register('phone')}
            />
          </FormField>
          <FormField label="ელ-ფოსტა" error={errors.email} required>
            <Input type="email" aria-invalid={!!errors.email} {...register('email')} />
          </FormField>
        </div>

        <FormField
          label="კომენტარი"
          error={errors.message}
          hint="არასავალდებულო, მაქს. 500 სიმბოლო"
        >
          <Textarea rows={4} aria-invalid={!!errors.message} {...register('message')} />
        </FormField>
      </fieldset>

      <div>
        <label className="flex items-start gap-3 text-sm text-slate-600">
          <input
            type="checkbox"
            className="mt-0.5 size-4 accent-brand-500"
            {...register('consent')}
          />
          ვეთანხმები პერსონალური მონაცემების დამუშავებას განაცხადის განხილვის მიზნით
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.consent.message}
          </p>
        )}
      </div>

      {submitStatus.type === 'error' && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {submitStatus.message}
        </p>
      )}

      <Button type="submit" isLoading={isSubmitting} className="w-full sm:w-auto">
        განაცხადის გაგზავნა
      </Button>
    </form>
  );
}

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { Button, FormField, Input, Select, Textarea } from '@/components/ui';
import { SEGMENTS } from '@/config/segments';
import { useProductList } from '@/features/products';
import { translateMessage } from '@/i18n/messages';
import { createRequest } from './api/requestsApi';
import { REQUEST_STATUS } from './constants';
import { consultationSchema } from './consultationSchema';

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

// კონსულტაციის / აზომვის განაცხადის ფორმა
export function ConsultationForm() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const products = useProductList();
  const [isSent, setIsSent] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(consultationSchema),
    mode: 'onTouched', // შეცდომა ჩანს მას შემდეგ, რაც მომხმარებელი ველს დატოვებს
    defaultValues: {
      ...EMPTY_FORM,
      // კალკულატორიდან გადმოსვლა: /consultation?productId=3&area=10.00
      productId: searchParams.get('productId') ?? '',
      area: searchParams.get('area') ?? '',
    },
  });

  // პროდუქტები ფორმაზე გვიან მოდის - <select>-ს თავიდან ვუწერთ მნიშვნელობას
  useEffect(() => {
    if (products.length > 0) setValue('productId', getValues('productId'));
  }, [products, setValue, getValues]);

  const onSubmit = async (formData) => {
    // consent მხოლოდ შემოწმებისთვისაა - ბაზაში არ ვინახავთ
    // eslint-disable-next-line no-unused-vars
    const { consent, ...request } = formData;

    try {
      await createRequest({
        ...request,
        status: REQUEST_STATUS.NEW,
        createdAt: new Date().toISOString(),
      });
      setServerError('');
      setIsSent(true);
      reset(EMPTY_FORM);
    } catch (error) {
      setServerError(error.message);
    }
  };

  if (isSent) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center dark:border-green-500/30 dark:bg-green-500/10">
        <p className="text-4xl text-green-700 dark:text-green-300">✓</p>
        <h2 className="mt-2 text-xl font-semibold text-green-800 dark:text-green-200">
          {t('consultation.successTitle')}
        </h2>
        <p className="mt-2 text-green-700 dark:text-green-300">{t('consultation.successText')}</p>
        <Button variant="secondary" className="mt-6" onClick={() => setIsSent(false)}>
          {t('consultation.newRequest')}
        </Button>
      </div>
    );
  }

  return (
    // noValidate - ბრაუზერის ჩაშენებულ შემოწმებას ვთიშავთ, ამოწმებს Yup
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-2xl border border-line bg-surface p-6"
    >
      <fieldset className="space-y-4">
        <legend className="mb-2 text-lg font-semibold text-fg">{t('consultation.company')}</legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={t('consultation.companyName')} error={errors.companyName} required>
            <Input aria-invalid={!!errors.companyName} {...register('companyName')} />
          </FormField>
          <FormField
            label={t('consultation.companyCode')}
            error={errors.companyCode}
            hint={t('consultation.companyCodeHint')}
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
          <FormField label={t('consultation.segment')} error={errors.segment} required>
            <Select aria-invalid={!!errors.segment} {...register('segment')}>
              <option value="">{t('consultation.choose')}</option>
              {SEGMENTS.map((segmentId) => (
                <option key={segmentId} value={segmentId}>
                  {t(`segments.${segmentId}`)}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label={t('consultation.area')} error={errors.area} required>
            <Input type="number" step="0.1" aria-invalid={!!errors.area} {...register('area')} />
          </FormField>
        </div>

        <FormField label={t('consultation.preferredFilm')} hint={t('common.optional')}>
          <Select {...register('productId')}>
            <option value="">{t('consultation.notSure')}</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </Select>
        </FormField>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="mb-2 text-lg font-semibold text-fg">
          {t('consultation.contactPerson')}
        </legend>

        <FormField label={t('consultation.fullName')} error={errors.contactPerson} required>
          <Input aria-invalid={!!errors.contactPerson} {...register('contactPerson')} />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label={t('consultation.phone')}
            error={errors.phone}
            hint={t('consultation.phoneHint')}
            required
          >
            <Input
              type="tel"
              placeholder="+995 5__ __ __ __"
              aria-invalid={!!errors.phone}
              {...register('phone')}
            />
          </FormField>
          <FormField label={t('consultation.email')} error={errors.email} required>
            <Input type="email" aria-invalid={!!errors.email} {...register('email')} />
          </FormField>
        </div>

        <FormField
          label={t('consultation.comment')}
          error={errors.message}
          hint={t('consultation.commentHint')}
        >
          <Textarea rows={4} aria-invalid={!!errors.message} {...register('message')} />
        </FormField>
      </fieldset>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            className="mt-0.5 size-4 accent-brand-500"
            {...register('consent')}
          />
          {t('consultation.consent')}
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {translateMessage(t, errors.consent.message)}
          </p>
        )}
      </div>

      {serverError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300"
        >
          {t(serverError)}
        </p>
      )}

      <Button type="submit" isLoading={isSubmitting} className="w-full sm:w-auto">
        {t('consultation.submit')}
      </Button>
    </form>
  );
}

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { Button, FormField, Input, Select, Textarea } from '@/components/ui';
import { SEGMENTS } from '@/config/segments';
import { LANGUAGES } from '@/i18n';
import { translateMessage } from '@/i18n/messages';
import { PIXEL_PITCH_OPTIONS } from './constants';
import { productSchema } from './productSchema';

const EMPTY_PRODUCT = {
  name: '',
  pixelPitch: '',
  transparency: '',
  brightness: '',
  thickness: '',
  weight: '',
  powerConsumption: '',
  minViewingDistance: '',
  pricePerSqm: '',
  segments: [],
  description: { ka: '', en: '', ru: '' },
  image: '',
  isFeatured: false,
};

// რიცხვითი ველები მასივადაა აღწერილი - 7 ერთნაირ <Input>-ს ერთი map() ხატავს
const NUMBER_FIELDS = [
  { name: 'transparency', labelKey: 'product.transparency', unit: '%' },
  { name: 'brightness', labelKey: 'product.brightness', unit: 'nits' },
  { name: 'thickness', labelKey: 'product.thickness', unitKey: 'units.mm', step: '0.1' },
  { name: 'weight', labelKey: 'product.weight', unitKey: 'units.kgPerSqm', step: '0.1' },
  { name: 'powerConsumption', labelKey: 'product.power', unitKey: 'units.wPerSqm' },
  { name: 'minViewingDistance', labelKey: 'product.viewingDistance', unitKey: 'units.m' },
  { name: 'pricePerSqm', labelKey: 'product.price', unit: '₾/m²' },
];

// ფორმის საწყისი მნიშვნელობები პროდუქტიდან (ვიღებთ მხოლოდ ფორმის ველებს)
function toFormValues(product) {
  if (!product) return EMPTY_PRODUCT;
  const values = Object.fromEntries(Object.keys(EMPTY_PRODUCT).map((key) => [key, product[key]]));
  // ძველ მონაცემებში აღწერა შეიძლება სტრიქონი იყოს → { ka, en, ru }
  const description =
    typeof product.description === 'string' ? { ka: product.description } : product.description;
  return {
    ...values,
    description: { ...EMPTY_PRODUCT.description, ...description },
    image: product.image ?? '', // null ბაზიდან → ცარიელი სტრიქონი <input>-ისთვის
  };
}

// ერთი ფორმა შექმნისთვისაც და რედაქტირებისთვისაც - განსხვავდება მხოლოდ საწყისი მნიშვნელობები
export function ProductForm({ product, onSubmit, onCancel }) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(productSchema),
    mode: 'onTouched',
    defaultValues: toFormValues(product),
  });

  const submit = async (data) => {
    setServerError('');
    try {
      // ცარიელ ფოტოს ვინახავთ null-ად - ბარათი LED-ბადეს აჩვენებს
      await onSubmit({ ...data, image: data.image || null });
    } catch (error) {
      setServerError(error.message);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
        <FormField label={t('product.name')} error={errors.name} required>
          <Input aria-invalid={!!errors.name} {...register('name')} />
        </FormField>
        <FormField label="Pixel Pitch" error={errors.pixelPitch} required>
          <Select aria-invalid={!!errors.pixelPitch} {...register('pixelPitch')}>
            <option value="">-</option>
            {PIXEL_PITCH_OPTIONS.map((pitch) => (
              <option key={pitch} value={pitch}>
                P{pitch}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {NUMBER_FIELDS.map((field) => (
          <FormField
            key={field.name}
            label={`${t(field.labelKey)} (${field.unitKey ? t(field.unitKey) : field.unit})`}
            error={errors[field.name]}
            required
          >
            <Input
              type="number"
              step={field.step ?? '1'}
              aria-invalid={!!errors[field.name]}
              {...register(field.name)}
            />
          </FormField>
        ))}
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-fg-soft">
          {t('product.segments')} <span className="text-red-500">*</span>
        </legend>
        {/* რამდენიმე ჩეკბოქსი ერთი name-ით → react-hook-form მასივს აგროვებს */}
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {SEGMENTS.map((segmentId) => (
            <label key={segmentId} className="flex items-center gap-2 text-sm text-fg-soft">
              <input
                type="checkbox"
                value={segmentId}
                className="size-4 accent-brand-500"
                {...register('segments')}
              />
              {t(`segments.${segmentId}`)}
            </label>
          ))}
        </div>
        {errors.segments && (
          <p role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {translateMessage(t, errors.segments.message)}
          </p>
        )}
      </fieldset>

      {/* აღწერა თითოეულ ენაზე: «description.ka» - description ობიექტის ჩადგმული ველი */}
      {LANGUAGES.map((language) => {
        const isMain = language.code === 'ka';
        return (
          <FormField
            key={language.code}
            label={t('product.descriptionIn', { language: language.name })}
            error={errors.description?.[language.code]}
            hint={isMain ? t('product.descriptionHint') : t('product.descriptionOptionalHint')}
            required={isMain}
          >
            <Textarea
              rows={3}
              lang={language.code}
              aria-invalid={!!errors.description?.[language.code]}
              {...register(`description.${language.code}`)}
            />
          </FormField>
        );
      })}

      <FormField label={t('product.image')} error={errors.image} hint={t('product.imageHint')}>
        <Input
          placeholder="/images/products/…"
          aria-invalid={!!errors.image}
          {...register('image')}
        />
      </FormField>

      <label className="flex items-center gap-2 text-sm text-fg-soft">
        <input type="checkbox" className="size-4 accent-brand-500" {...register('isFeatured')} />
        {t('product.featured')}
      </label>

      {serverError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300"
        >
          {t(serverError)}
        </p>
      )}

      <div className="flex justify-end gap-3 border-t border-line pt-4">
        <Button variant="secondary" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {product ? t('common.save') : t('common.add')}
        </Button>
      </div>
    </form>
  );
}

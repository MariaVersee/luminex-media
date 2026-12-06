import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, FormField, Input, Select, Textarea } from '@/components/ui';
import { SEGMENTS } from '@/config/segments';
import { PIXEL_PITCH_OPTIONS } from '../constants';
import { productSchema } from '../schemas/productSchema';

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
  description: '',
  isFeatured: false,
};

/** Числовые поля описаны массивом — 8 одинаковых <Input> рисуем одним map() */
const NUMBER_FIELDS = [
  { name: 'transparency', label: 'გამჭვირვალობა (%)' },
  { name: 'brightness', label: 'სიკაშკაშე (nits)' },
  { name: 'thickness', label: 'სისქე (მმ)', step: '0.1' },
  { name: 'weight', label: 'წონა (კგ/მ²)', step: '0.1' },
  { name: 'powerConsumption', label: 'მოხმარება (ვტ/მ²)' },
  { name: 'minViewingDistance', label: 'მინ. ხედვის მანძილი (მ)' },
  { name: 'pricePerSqm', label: 'ფასი (₾/მ²)' },
];

/**
 * Одна форма и для создания, и для редактирования.
 * Разница только в начальных значениях: пустые или данные продукта.
 *
 * @param {{ product?: object, onSubmit: (data: object) => Promise<void>, onCancel: () => void }} props
 */
export function ProductForm({ product, onSubmit, onCancel }) {
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(productSchema),
    mode: 'onTouched',
    // При редактировании берём только поля формы (без id, image, createdAt)
    defaultValues: product
      ? Object.fromEntries(Object.keys(EMPTY_PRODUCT).map((key) => [key, product[key]]))
      : EMPTY_PRODUCT,
  });

  const submit = async (data) => {
    setServerError('');
    try {
      await onSubmit(data);
    } catch (error) {
      setServerError(error.message);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
        <FormField label="სახელი" error={errors.name} required>
          <Input aria-invalid={!!errors.name} {...register('name')} />
        </FormField>
        <FormField label="Pixel Pitch" error={errors.pixelPitch} required>
          <Select aria-invalid={!!errors.pixelPitch} {...register('pixelPitch')}>
            <option value="">—</option>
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
          <FormField key={field.name} label={field.label} error={errors[field.name]} required>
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
        <legend className="mb-2 text-sm font-medium text-slate-700">
          სეგმენტები <span className="text-red-500">*</span>
        </legend>
        {/* Несколько чекбоксов с одним name → react-hook-form соберёт массив значений */}
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {SEGMENTS.map((segment) => (
            <label key={segment.id} className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                value={segment.id}
                className="size-4 accent-brand-500"
                {...register('segments')}
              />
              {segment.name}
            </label>
          ))}
        </div>
        {errors.segments && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.segments.message}
          </p>
        )}
      </fieldset>

      <FormField label="აღწერა" error={errors.description} hint="20–500 სიმბოლო" required>
        <Textarea rows={3} aria-invalid={!!errors.description} {...register('description')} />
      </FormField>

      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" className="size-4 accent-brand-500" {...register('isFeatured')} />
        პოპულარული (გამოჩნდება ნიშნით კატალოგში)
      </label>

      {serverError && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {serverError}
        </p>
      )}

      <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          გაუქმება
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {product ? 'შენახვა' : 'დამატება'}
        </Button>
      </div>
    </form>
  );
}

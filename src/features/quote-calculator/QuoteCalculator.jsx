import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { FormField, Input, Select } from '@/components/ui';
import { useProductList } from '@/features/products';
import { formatGel } from '@/utils/format';
import { PRICING } from '@/config/pricing';
import { quoteSchema } from './quoteSchema';
import { calculateQuote } from './calculateQuote';
import { QuoteResult } from './QuoteResult';

// ცარიელი ველი → undefined (Yup შეცდომას აჩვენებს), სხვა შემთხვევაში - რიცხვი
const toNumber = (value) => (value === '' || value === null ? undefined : Number(value));

// კალკულატორი „ცოცხლად“ ითვლის: mode 'onChange' + useWatch, ღილაკი „დათვლა“ არ არის
export function QuoteCalculator() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const products = useProductList();

  const {
    register,
    control,
    setValue,
    getValues,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(quoteSchema),
    mode: 'onChange',
    defaultValues: {
      width: 4,
      height: 2.5,
      // /calculator?productId=3 - გადმოსვლა კატალოგის ბარათიდან
      productId: toNumber(searchParams.get('productId') ?? ''),
      include3dContent: false,
      videosCount: 1,
      hoursPerDay: 12,
    },
  });

  // პროდუქტები სერვერიდან ფორმის პირველი რენდერის შემდეგ მოდის - <select>-ს თავიდან ვუწერთ მნიშვნელობას
  useEffect(() => {
    if (products.length > 0) setValue('productId', getValues('productId'));
  }, [products, setValue, getValues]);

  const values = useWatch({ control });
  const selectedProduct = products.find((product) => product.id === values.productId);

  const quote =
    isValid && selectedProduct ? calculateQuote({ ...values, product: selectedProduct }) : null;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* noValidate: ბრაუზერის შემოწმებას ვთიშავთ - ამოწმებს Yup */}
      <form noValidate className="space-y-5 rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-lg font-semibold text-fg">{t('calculator.parameters')}</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={t('calculator.width')} error={errors.width}>
            <Input
              type="number"
              step="0.1"
              aria-invalid={!!errors.width}
              {...register('width', { setValueAs: toNumber })}
            />
          </FormField>
          <FormField label={t('calculator.height')} error={errors.height}>
            <Input
              type="number"
              step="0.1"
              aria-invalid={!!errors.height}
              {...register('height', { setValueAs: toNumber })}
            />
          </FormField>
        </div>

        <FormField label={t('calculator.film')} error={errors.productId}>
          <Select
            aria-invalid={!!errors.productId}
            {...register('productId', { setValueAs: toNumber })}
          >
            <option value="">{t('calculator.chooseFilm')}</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} · {formatGel(product.pricePerSqm)} {t('common.perSqm')}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label={t('calculator.hoursPerDay')} error={errors.hoursPerDay}>
          <Input
            type="number"
            aria-invalid={!!errors.hoursPerDay}
            {...register('hoursPerDay', { setValueAs: toNumber })}
          />
        </FormField>

        <div className="space-y-3 rounded-xl bg-surface-muted p-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              className="size-4 accent-brand-500"
              {...register('include3dContent')}
            />
            <span className="text-sm font-medium text-fg-soft">
              {t('calculator.content3d', { price: formatGel(PRICING.CONTENT_3D_PRICE_PER_VIDEO) })}
            </span>
          </label>

          <FormField label={t('calculator.videosCount')} error={errors.videosCount}>
            <Input
              type="number"
              aria-invalid={!!errors.videosCount}
              disabled={!values.include3dContent}
              {...register('videosCount', { setValueAs: toNumber })}
            />
          </FormField>
        </div>
      </form>

      <QuoteResult quote={quote} productId={values.productId} />
    </div>
  );
}

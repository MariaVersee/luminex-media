import { useEffect, useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSearchParams } from 'react-router-dom';
import { FormField, Input, Select } from '@/components/ui';
import { useProductList } from '@/features/products';
import { formatGel } from '@/utils/format';
import { PRICING } from '@/config/pricing';
import { quoteSchema } from '../schemas/quoteSchema';
import { calculateQuote } from '../utils/calculateQuote';
import { QuoteResult } from './QuoteResult';

/** Пустое поле → undefined (Yup покажет ошибку), иначе строку превращаем в число */
const toNumber = (value) => (value === '' || value === null ? undefined : Number(value));

/**
 * Калькулятор считает «вживую»: результат обновляется при каждом изменении поля,
 * кнопки «Посчитать» нет. Для этого:
 *  - mode: 'onChange' — валидация на каждый ввод;
 *  - useWatch — подписка на текущие значения полей;
 *  - useMemo — пересчёт только когда значения меняются.
 */
export function QuoteCalculator() {
  const [searchParams] = useSearchParams();

  // Список плёнок — из feature products (загрузится, если ещё не загружен)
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
      // /calculator?productId=3 — переход с карточки в каталоге
      productId: toNumber(searchParams.get('productId') ?? ''),
      include3dContent: false,
      videosCount: 1,
      hoursPerDay: 12,
    },
  });

  // Продукты приходят с сервера ПОСЛЕ первого рендера формы. В тот момент в <select>
  // ещё нет нужного <option>, и браузер показывает пустой вариант. Когда список пришёл,
  // заново записываем значение — RHF обновит <select>.
  useEffect(() => {
    if (products.length > 0) setValue('productId', getValues('productId'));
  }, [products, setValue, getValues]);

  const values = useWatch({ control });
  const selectedProduct = products.find((product) => product.id === values.productId);

  const quote = useMemo(() => {
    if (!isValid || !selectedProduct) return null;
    return calculateQuote({ ...values, product: selectedProduct });
  }, [isValid, selectedProduct, values]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* noValidate: отключаем встроенные подсказки браузера — валидирует Yup */}
      <form noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">ვიტრინის პარამეტრები</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="სიგანე (მ)" error={errors.width}>
            <Input
              type="number"
              step="0.1"
              aria-invalid={!!errors.width}
              {...register('width', { setValueAs: toNumber })}
            />
          </FormField>
          <FormField label="სიმაღლე (მ)" error={errors.height}>
            <Input
              type="number"
              step="0.1"
              aria-invalid={!!errors.height}
              {...register('height', { setValueAs: toNumber })}
            />
          </FormField>
        </div>

        <FormField label="LED ფირი" error={errors.productId}>
          <Select
            aria-invalid={!!errors.productId}
            {...register('productId', { setValueAs: toNumber })}
          >
            <option value="">— აირჩიეთ ფირი —</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} · {formatGel(product.pricePerSqm)} / მ²
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="ეკრანის მუშაობა დღეში (სთ)" error={errors.hoursPerDay}>
          <Input
            type="number"
            aria-invalid={!!errors.hoursPerDay}
            {...register('hoursPerDay', { setValueAs: toNumber })}
          />
        </FormField>

        <div className="space-y-3 rounded-xl bg-slate-50 p-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              className="size-4 accent-brand-500"
              {...register('include3dContent')}
            />
            <span className="text-sm font-medium text-slate-700">
              3D / დინამიური კონტენტის დამზადება ({formatGel(PRICING.CONTENT_3D_PRICE_PER_VIDEO)} /
              ვიდეო)
            </span>
          </label>

          <FormField label="ვიდეოების რაოდენობა" error={errors.videosCount}>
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

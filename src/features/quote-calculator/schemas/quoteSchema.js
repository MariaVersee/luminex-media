import * as yup from 'yup';

/**
 * Правила валидации формы калькулятора (Yup).
 * - required:  поле пустое (undefined). Без него Yup считает пустое поле допустимым!
 * - typeError: в поле не число (NaN).
 */
export const quoteSchema = yup.object({
  width: yup
    .number()
    .typeError('შეიყვანეთ სიგანე')
    .required('შეიყვანეთ სიგანე')
    .min(0.5, 'მინიმუმ 0.5 მ')
    .max(50, 'მაქსიმუმ 50 მ'),
  height: yup
    .number()
    .typeError('შეიყვანეთ სიმაღლე')
    .required('შეიყვანეთ სიმაღლე')
    .min(0.5, 'მინიმუმ 0.5 მ')
    .max(10, 'მაქსიმუმ 10 მ'),
  productId: yup.number().typeError('აირჩიეთ ფირი').required('აირჩიეთ ფირი'),
  include3dContent: yup.boolean(),
  // Количество роликов проверяем только если галочка 3D включена
  videosCount: yup.number().when('include3dContent', {
    is: true,
    then: (schema) =>
      schema
        .typeError('შეიყვანეთ რაოდენობა')
        .required('შეიყვანეთ რაოდენობა')
        .min(1, 'მინიმუმ 1')
        .max(10, 'მაქსიმუმ 10'),
    otherwise: (schema) =>
      schema
        .notRequired()
        .nullable()
        .transform(() => null),
  }),
  hoursPerDay: yup
    .number()
    .typeError('შეიყვანეთ საათები')
    .required('შეიყვანეთ საათები')
    .min(1, 'მინიმუმ 1 სთ')
    .max(24, 'მაქსიმუმ 24 სთ'),
});

import * as yup from 'yup';
import { SEGMENTS } from '@/config/segments';
import { PIXEL_PITCH_OPTIONS } from '../constants';

/** Пустое поле → undefined, чтобы сработал required (а не «0») */
const emptyToUndefined = (value, originalValue) =>
  originalValue === '' || originalValue === null ? undefined : value;

/**
 * Числовое поле с границами. Функция-«фабрика» убирает повторение:
 * у продукта 7 числовых полей с одинаковыми правилами, разные только числа.
 */
const numberField = (label, min, max) =>
  yup
    .number()
    .transform(emptyToUndefined)
    .typeError(`${label}: შეიყვანეთ რიცხვი`)
    .required(`შეიყვანეთ ${label}`)
    .min(min, `მინიმუმ ${min}`)
    .max(max, `მაქსიმუმ ${max}`);

export const productSchema = yup.object({
  name: yup.string().trim().required('შეიყვანეთ სახელი').min(3, 'მინიმუმ 3 სიმბოლო'),
  pixelPitch: yup
    .number()
    .transform(emptyToUndefined)
    .required('აირჩიეთ Pixel Pitch')
    .oneOf(PIXEL_PITCH_OPTIONS, 'აირჩიეთ Pixel Pitch'),
  transparency: numberField('გამჭვირვალობა', 50, 95),
  brightness: numberField('სიკაშკაშე', 500, 10000),
  thickness: numberField('სისქე', 0.5, 5),
  weight: numberField('წონა', 0.5, 5),
  powerConsumption: numberField('მოხმარება', 10, 1000),
  minViewingDistance: numberField('ხედვის მანძილი', 1, 50),
  pricePerSqm: numberField('ფასი', 500, 20000),
  segments: yup
    .array()
    .of(yup.string().oneOf(SEGMENTS.map((segment) => segment.id)))
    .min(1, 'აირჩიეთ მინიმუმ ერთი სეგმენტი'),
  description: yup
    .string()
    .trim()
    .required('შეიყვანეთ აღწერა')
    .min(20, 'მინიმუმ 20 სიმბოლო')
    .max(500, 'მაქსიმუმ 500 სიმბოლო'),
  isFeatured: yup.boolean(),
});

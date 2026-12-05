import * as yup from 'yup';
import { SEGMENTS } from '@/config/segments';

/** Пустая строка из <input>/<select> → undefined, чтобы сработал required */
const emptyToUndefined = (value, originalValue) =>
  originalValue === '' || originalValue === null ? undefined : value;

/**
 * Валидация заявки. Регулярные выражения:
 *  - ^\d{9}$ — ровно 9 цифр (идентификационный код юрлица в Грузии);
 *  - телефон — грузинский мобильный: 5XX XX XX XX, можно с +995 и пробелами.
 */
export const consultationSchema = yup.object({
  companyName: yup
    .string()
    .trim()
    .required('შეიყვანეთ კომპანიის სახელი')
    .min(2, 'მინიმუმ 2 სიმბოლო'),
  companyCode: yup
    .string()
    .trim()
    .required('შეიყვანეთ საიდენტიფიკაციო კოდი')
    .matches(/^\d{9}$/, 'კოდი უნდა შედგებოდეს 9 ციფრისგან'),
  segment: yup
    .string()
    .required('აირჩიეთ სეგმენტი')
    .oneOf(
      SEGMENTS.map((segment) => segment.id),
      'აირჩიეთ სეგმენტი',
    ),
  area: yup
    .number()
    .transform(emptyToUndefined)
    .typeError('შეიყვანეთ რიცხვი')
    .required('შეიყვანეთ სავარაუდო ფართობი')
    .min(1, 'მინიმუმ 1 მ²')
    .max(1000, 'მაქსიმუმ 1000 მ²'),
  // Необязательное поле: пустое значение превращаем в null
  productId: yup.number().transform(emptyToUndefined).nullable().default(null),
  contactPerson: yup
    .string()
    .trim()
    .required('შეიყვანეთ საკონტაქტო პირი')
    .min(2, 'მინიმუმ 2 სიმბოლო'),
  phone: yup
    .string()
    .trim()
    .required('შეიყვანეთ ტელეფონი')
    .matches(/^(\+995\s?)?5\d{2}\s?\d{2}\s?\d{2}\s?\d{2}$/, 'ფორმატი: 5XX XX XX XX'),
  email: yup.string().trim().required('შეიყვანეთ ელ-ფოსტა').email('ელ-ფოსტის ფორმატი არასწორია'),
  message: yup.string().trim().max(500, 'მაქსიმუმ 500 სიმბოლო'),
  consent: yup.boolean().oneOf([true], 'საჭიროა თანხმობა'),
});

import * as yup from 'yup';
import { SEGMENTS } from '@/config/segments';
import { msg } from '@/i18n/messages';

// ცარიელი ველი → undefined, რომ required-მა იმუშაოს
const emptyToUndefined = (value, originalValue) =>
  originalValue === '' || originalValue === null ? undefined : value;

/**
 * განაცხადის ვალიდაცია. შეტყობინებები - თარგმანის გასაღებებია.
 * companyCode: ზუსტად 9 ციფრი (იურიდიული პირის საიდენტიფიკაციო კოდი).
 * phone: ქართული მობილური 5XX XX XX XX, შეიძლება +995-ით და ჰარებით.
 */
export const consultationSchema = yup.object({
  companyName: yup.string().trim().required(msg.required).min(2, msg.minLength),
  companyCode: yup
    .string()
    .trim()
    .required(msg.required)
    .matches(/^\d{9}$/, 'validation.companyCode'),
  segment: yup.string().required(msg.choose).oneOf(SEGMENTS, msg.choose),
  area: yup
    .number()
    .transform(emptyToUndefined)
    .typeError(msg.number)
    .required(msg.required)
    .min(1, msg.min)
    .max(1000, msg.max),
  // არასავალდებულო ველი: ცარიელი → null
  productId: yup.number().transform(emptyToUndefined).nullable().default(null),
  contactPerson: yup.string().trim().required(msg.required).min(2, msg.minLength),
  phone: yup
    .string()
    .trim()
    .required(msg.required)
    .matches(/^(\+995\s?)?5\d{2}\s?\d{2}\s?\d{2}\s?\d{2}$/, 'validation.phone'),
  email: yup.string().trim().required(msg.required).email('validation.email'),
  message: yup.string().trim().max(500, msg.maxLength),
  consent: yup.boolean().oneOf([true], 'validation.consent'),
});

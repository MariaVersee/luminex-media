import * as yup from 'yup';
import { msg } from '@/i18n/messages';

// ტექსტის ნაცვლად - თარგმანის გასაღებები (იხ. i18n/messages.js)
export const loginSchema = yup.object({
  email: yup.string().trim().required(msg.required).email('validation.email'),
  password: yup.string().required(msg.required),
});

import * as yup from 'yup';
import { msg } from '@/i18n/messages';

// კალკულატორის ვალიდაცია. required - ველი ცარიელია; typeError - ველში რიცხვი არ არის
export const quoteSchema = yup.object({
  width: yup
    .number()
    .typeError(msg.number)
    .required(msg.required)
    .min(0.5, msg.min)
    .max(50, msg.max),
  height: yup
    .number()
    .typeError(msg.number)
    .required(msg.required)
    .min(0.5, msg.min)
    .max(10, msg.max),
  productId: yup.number().typeError(msg.choose).required(msg.choose),
  include3dContent: yup.boolean(),
  // როლიკების რაოდენობას ვამოწმებთ მხოლოდ მაშინ, თუ 3D მონიშნულია
  videosCount: yup.number().when('include3dContent', {
    is: true,
    then: (schema) =>
      schema.typeError(msg.number).required(msg.required).min(1, msg.min).max(10, msg.max),
    otherwise: (schema) =>
      schema
        .notRequired()
        .nullable()
        .transform(() => null),
  }),
  hoursPerDay: yup
    .number()
    .typeError(msg.number)
    .required(msg.required)
    .min(1, msg.min)
    .max(24, msg.max),
});

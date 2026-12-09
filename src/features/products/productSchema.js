import * as yup from 'yup';
import { SEGMENTS } from '@/config/segments';
import { msg } from '@/i18n/messages';
import { PIXEL_PITCH_OPTIONS } from './constants';

// ცარიელი ველი → undefined, რომ required-მა იმუშაოს (და არა «0»)
const emptyToUndefined = (value, originalValue) =>
  originalValue === '' || originalValue === null ? undefined : value;

// რიცხვითი ველი საზღვრებით: 7 ველს ერთნაირი წესები აქვს, განსხვავდება მხოლოდ რიცხვები
const numberField = (min, max) =>
  yup
    .number()
    .transform(emptyToUndefined)
    .typeError(msg.number)
    .required(msg.required)
    .min(min, msg.min)
    .max(max, msg.max);

export const productSchema = yup.object({
  name: yup.string().trim().required(msg.required).min(3, msg.minLength),
  pixelPitch: yup
    .number()
    .transform(emptyToUndefined)
    .required(msg.choose)
    .oneOf(PIXEL_PITCH_OPTIONS, msg.choose),
  transparency: numberField(50, 95),
  brightness: numberField(500, 10000),
  thickness: numberField(0.5, 5),
  weight: numberField(0.5, 5),
  powerConsumption: numberField(10, 1000),
  minViewingDistance: numberField(1, 50),
  pricePerSqm: numberField(500, 20000),
  segments: yup.array().of(yup.string().oneOf(SEGMENTS)).min(1, 'validation.segmentsMin'),
  // აღწერა სამ ენაზე: ქართული სავალდებულოა, ინგლისური და რუსული - სურვილისამებრ
  description: yup.object({
    ka: yup.string().trim().required(msg.required).min(20, msg.minLength).max(500, msg.maxLength),
    en: yup.string().trim().max(500, msg.maxLength),
    ru: yup.string().trim().max(500, msg.maxLength),
  }),
  // ფოტო არასავალდებულოა: გზა public/-დან (/images/…) ან სრული ბმული
  image: yup.string().trim().max(500, msg.maxLength),
  isFeatured: yup.boolean(),
});

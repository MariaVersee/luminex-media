/**
 * Yup-ის სქემებისთვის: ტექსტის ნაცვლად - თარგმანის გასაღები.
 * პარამეტრიანი წესი ({ min }, { max }) აბრუნებს { key, values }.
 */
export const msg = {
  required: 'validation.required',
  number: 'validation.number',
  choose: 'validation.choose',
  min: ({ min }) => ({ key: 'validation.min', values: { min } }),
  max: ({ max }) => ({ key: 'validation.max', values: { max } }),
  minLength: ({ min }) => ({ key: 'validation.minLength', values: { min } }),
  maxLength: ({ max }) => ({ key: 'validation.maxLength', values: { max } }),
};

// შეტყობინების თარგმნა: სტრიქონი 'validation.required' ან ობიექტი { key, values }
export function translateMessage(t, message) {
  if (!message) return '';
  if (typeof message === 'object') return t(message.key, message.values);
  return t(message);
}

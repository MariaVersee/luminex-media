import * as yup from 'yup';

export const loginSchema = yup.object({
  email: yup.string().trim().required('შეიყვანეთ ელ-ფოსტა').email('ელ-ფოსტის ფორმატი არასწორია'),
  password: yup.string().required('შეიყვანეთ პაროლი'),
});

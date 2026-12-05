/**
 * Статусы заявки. В базе храним английский ключ, на экране — грузинский текст.
 * Так текст можно менять, не трогая данные.
 */
export const REQUEST_STATUS = {
  NEW: 'new',
  MEASURING: 'measuring',
  OFFER_SENT: 'offer_sent',
  COMPLETED: 'completed',
};

export const REQUEST_STATUS_LABELS = {
  [REQUEST_STATUS.NEW]: 'ახალი',
  [REQUEST_STATUS.MEASURING]: 'აზომვაზეა',
  [REQUEST_STATUS.OFFER_SENT]: 'შეთავაზება გაგზავნილია',
  [REQUEST_STATUS.COMPLETED]: 'დასრულებული',
};

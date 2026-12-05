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

/** Цвет «бейджа» для каждого статуса */
export const REQUEST_STATUS_STYLES = {
  [REQUEST_STATUS.NEW]: 'bg-blue-100 text-blue-700',
  [REQUEST_STATUS.MEASURING]: 'bg-amber-100 text-amber-700',
  [REQUEST_STATUS.OFFER_SENT]: 'bg-violet-100 text-violet-700',
  [REQUEST_STATUS.COMPLETED]: 'bg-green-100 text-green-700',
};

/** Порядок статусов — для селекта и статистики */
export const REQUEST_STATUS_ORDER = [
  REQUEST_STATUS.NEW,
  REQUEST_STATUS.MEASURING,
  REQUEST_STATUS.OFFER_SENT,
  REQUEST_STATUS.COMPLETED,
];

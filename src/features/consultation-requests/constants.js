// განაცხადის სტატუსები: ბაზაში ინახება ინგლისური გასაღები, ეკრანზე - თარგმანი t(`status.${status}`)
export const REQUEST_STATUS = {
  NEW: 'new',
  MEASURING: 'measuring',
  OFFER_SENT: 'offer_sent',
  COMPLETED: 'completed',
};

// თითოეული სტატუსის „ბეჯის“ ფერი (dark: - მუქი თემისთვის)
export const REQUEST_STATUS_STYLES = {
  [REQUEST_STATUS.NEW]: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
  [REQUEST_STATUS.MEASURING]:
    'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  [REQUEST_STATUS.OFFER_SENT]:
    'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
  [REQUEST_STATUS.COMPLETED]:
    'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300',
};

// სტატუსების თანმიმდევრობა - სელექტისა და სტატისტიკისთვის
export const REQUEST_STATUS_ORDER = Object.values(REQUEST_STATUS);

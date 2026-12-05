/**
 * B2B-сегменты клиентов. Справочник почти никогда не меняется,
 * поэтому хранится константой в коде, а не запрашивается с сервера.
 * Используется в каталоге, кейсах и форме заявки.
 */
export const SEGMENTS = [
  { id: 'mall', name: 'სავაჭრო ცენტრები' },
  { id: 'retail', name: 'ბრენდული მაღაზიები' },
  { id: 'auto', name: 'ავტოსალონები' },
  { id: 'bank', name: 'ბანკები' },
  { id: 'office', name: 'ბიზნეს-ცენტრები' },
];

/** @param {string} id → «სავაჭრო ცენტრები» */
export function getSegmentName(id) {
  return SEGMENTS.find((segment) => segment.id === id)?.name ?? id;
}

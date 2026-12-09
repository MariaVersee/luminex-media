import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

// მოდალური ფანჯარა ჩაშენებულ <dialog>-ზე: ფონის დაბნელება, Esc და ფოკუსი - ბრაუზერისგან
export function Modal({ isOpen, onClose, title, children }) {
  const { t } = useTranslation();
  const dialogRef = useRef(null);

  // isOpen-ს React მართავს, <dialog> კი showModal()/close() მეთოდებით იხსნება
  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose} // Esc-ზეც მუშაობს
      className="m-auto w-full max-w-2xl rounded-2xl bg-surface p-0 text-fg shadow-xl backdrop:bg-slate-900/60"
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 className="text-lg font-semibold text-fg">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('common.close')}
          className="text-2xl leading-none text-subtle hover:text-fg-soft"
        >
          ×
        </button>
      </div>
      {/* შიგთავსს მხოლოდ ღია ფანჯარაში ვხატავთ - ფორმა ყოველ ჯერზე „ახალია“ */}
      <div className="max-h-[75vh] overflow-y-auto px-6 py-5">{isOpen && children}</div>
    </dialog>
  );
}

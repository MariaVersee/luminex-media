import { useEffect, useRef } from 'react';

/**
 * Модальное окно на встроенном HTML-элементе <dialog>.
 * Браузер сам даёт: затемнение фона (::backdrop), закрытие по Esc,
 * удержание фокуса внутри окна. Библиотеки не нужны.
 *
 * @param {{ isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }} props
 */
export function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);

  // React управляет пропом isOpen, а <dialog> открывается методами showModal()/close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose} // срабатывает и при Esc
      className="m-auto w-full max-w-2xl rounded-2xl p-0 shadow-xl backdrop:bg-slate-900/60"
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="დახურვა"
          className="text-2xl leading-none text-slate-400 hover:text-slate-700"
        >
          ×
        </button>
      </div>
      {/* Содержимое рендерим только когда окно открыто — форма каждый раз «свежая» */}
      <div className="max-h-[75vh] overflow-y-auto px-6 py-5">{isOpen && children}</div>
    </dialog>
  );
}

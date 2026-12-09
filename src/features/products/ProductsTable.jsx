import { useTranslation } from 'react-i18next';
import { formatGel } from '@/utils/format';

// ადმინკის პროდუქტების ცხრილი: თავად არაფერს ცვლის, მხოლოდ იძახებს onEdit / onDelete
export function ProductsTable({ products, onEdit, onDelete }) {
  const { t } = useTranslation();

  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line-strong p-8 text-center text-muted">
        {t('admin.noProducts')}
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface-muted text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">{t('admin.columns.name')}</th>
            <th className="px-4 py-3 font-medium">{t('admin.columns.pitch')}</th>
            <th className="px-4 py-3 font-medium">{t('admin.columns.transparency')}</th>
            <th className="px-4 py-3 font-medium">{t('admin.columns.pricePerSqm')}</th>
            <th className="px-4 py-3 font-medium">{t('admin.columns.featured')}</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {products.map((product) => (
            <tr key={product.id}>
              <td className="px-4 py-3 font-medium text-fg">{product.name}</td>
              <td className="px-4 py-3">P{product.pixelPitch}</td>
              <td className="px-4 py-3">{product.transparency}%</td>
              <td className="px-4 py-3 whitespace-nowrap">{formatGel(product.pricePerSqm)}</td>
              <td className="px-4 py-3">{product.isFeatured ? '★' : '-'}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onEdit(product)}
                  className="mr-4 text-brand-600 hover:underline"
                >
                  {t('common.edit')}
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(product)}
                  className="text-red-600 hover:underline dark:text-red-400"
                >
                  {t('common.delete')}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

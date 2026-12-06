import { formatGel } from '@/utils/format';

/**
 * Таблица продуктов в админке. Сама ничего не меняет —
 * сообщает наверх, что нажали «изменить» или «удалить» (onEdit / onDelete).
 *
 * @param {{ products: Array<object>, onEdit: (product: object) => void,
 *           onDelete: (product: object) => void }} props
 */
export function ProductsTable({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
        პროდუქტები არ არის — დაამატეთ პირველი
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">სახელი</th>
            <th className="px-4 py-3 font-medium">Pitch</th>
            <th className="px-4 py-3 font-medium">გამჭვირვალობა</th>
            <th className="px-4 py-3 font-medium">ფასი / მ²</th>
            <th className="px-4 py-3 font-medium">პოპულარული</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {products.map((product) => (
            <tr key={product.id}>
              <td className="px-4 py-3 font-medium text-slate-900">{product.name}</td>
              <td className="px-4 py-3">P{product.pixelPitch}</td>
              <td className="px-4 py-3">{product.transparency}%</td>
              <td className="px-4 py-3 whitespace-nowrap">{formatGel(product.pricePerSqm)}</td>
              <td className="px-4 py-3">{product.isFeatured ? '★' : '—'}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onEdit(product)}
                  className="mr-4 text-brand-600 hover:underline"
                >
                  რედაქტირება
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(product)}
                  className="text-red-600 hover:underline"
                >
                  წაშლა
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

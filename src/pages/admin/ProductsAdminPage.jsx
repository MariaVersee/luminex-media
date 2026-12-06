import { useState } from 'react';
import { Button, Modal } from '@/components/ui';
import { ProductForm, ProductsTable, useProductList, useProductsStore } from '@/features/products';

/**
 * Управление продуктами (CRUD).
 *
 * editingProduct — какой продукт сейчас в модальном окне:
 *   null       → окно закрыто
 *   'new'      → создаём новый
 *   { ...obj } → редактируем этот продукт
 * Одна переменная вместо двух (isOpen + product) — меньше шансов на рассинхрон.
 */
export default function ProductsAdminPage() {
  const products = useProductList();
  const isLoading = useProductsStore((state) => state.isLoading);
  const createProduct = useProductsStore((state) => state.createProduct);
  const updateProduct = useProductsStore((state) => state.updateProduct);
  const deleteProduct = useProductsStore((state) => state.deleteProduct);

  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteError, setDeleteError] = useState('');

  const isNew = editingProduct === 'new';
  const closeModal = () => setEditingProduct(null);

  const handleSubmit = async (data) => {
    if (isNew) {
      await createProduct(data);
    } else {
      await updateProduct(editingProduct.id, data);
    }
    closeModal(); // закрываем только если сохранение прошло без ошибки
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`წავშალოთ „${product.name}“?`)) return;
    setDeleteError('');
    try {
      await deleteProduct(product.id);
    } catch (error) {
      setDeleteError(error.message);
    }
  };

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">პროდუქტების მართვა</h1>
          <p className="text-slate-500">ცვლილებები მაშინვე გამოჩნდება კატალოგში</p>
        </div>
        <Button onClick={() => setEditingProduct('new')}>+ ახალი პროდუქტი</Button>
      </header>

      {deleteError && <p className="rounded-lg bg-red-50 p-3 text-red-700">{deleteError}</p>}

      {isLoading && products.length === 0 ? (
        <p className="text-slate-500">იტვირთება…</p>
      ) : (
        <ProductsTable products={products} onEdit={setEditingProduct} onDelete={handleDelete} />
      )}

      <Modal
        isOpen={editingProduct !== null}
        onClose={closeModal}
        title={isNew ? 'ახალი პროდუქტი' : 'პროდუქტის რედაქტირება'}
      >
        <ProductForm
          product={isNew ? undefined : editingProduct}
          onSubmit={handleSubmit}
          onCancel={closeModal}
        />
      </Modal>
    </section>
  );
}

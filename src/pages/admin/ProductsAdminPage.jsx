import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from '@/components/ui';
import { ProductForm, ProductsTable, useProductList, useProductsStore } from '@/features/products';

/**
 * პროდუქტების მართვა (CRUD). editingProduct - რა არის მოდალურ ფანჯარაში:
 * null → ფანჯარა დახურულია, 'new' → ახალს ვქმნით, ობიექტი → ამ პროდუქტს ვარედაქტირებთ.
 */
export default function ProductsAdminPage() {
  const { t } = useTranslation();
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
    closeModal(); // ვხურავთ მხოლოდ წარმატებული შენახვის შემდეგ
  };

  const handleDelete = async (product) => {
    if (!window.confirm(t('admin.confirmDeleteProduct', { name: product.name }))) return;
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
          <h1 className="text-2xl font-bold text-fg">{t('admin.productsTitle')}</h1>
          <p className="text-muted">{t('admin.productsSubtitle')}</p>
        </div>
        <Button onClick={() => setEditingProduct('new')}>{t('admin.newProduct')}</Button>
      </header>

      {deleteError && (
        <p className="rounded-lg bg-red-50 p-3 text-red-700 dark:bg-red-500/10 dark:text-red-300">
          {t(deleteError)}
        </p>
      )}

      {isLoading && products.length === 0 ? (
        <p className="text-muted">{t('common.loading')}</p>
      ) : (
        <ProductsTable products={products} onEdit={setEditingProduct} onDelete={handleDelete} />
      )}

      <Modal
        isOpen={editingProduct !== null}
        onClose={closeModal}
        title={isNew ? t('admin.newProductTitle') : t('admin.editProductTitle')}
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

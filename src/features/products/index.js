// Публичный API feature «products»: снаружи импортируем только отсюда
export { ProductFilters } from './components/ProductFilters';
export { ProductGrid } from './components/ProductGrid';
export { ProductCard } from './components/ProductCard';
export { ProductForm } from './components/ProductForm';
export { ProductsTable } from './components/ProductsTable';
export { useProductsStore } from './store/useProductsStore';
export { useProductList } from './hooks/useProductList';
export { PIXEL_PITCH_OPTIONS } from './constants';

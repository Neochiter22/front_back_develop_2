import React, { useEffect, useState } from 'react';
import './ProductsPage.scss';
import { api } from '../../api';
import ProductList from '../../components/ProductList';
import ProductModal from '../../components/ProductModal';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
      alert('Не удалось загрузить товары');
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setModalMode('create');
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setModalMode('edit');
    setEditingProduct(product);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = async (id) => {
    const ok = window.confirm('Удалить этот товар?');
    if (!ok) return;

    try {
      await api.deleteProduct(id);
      setProducts((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error(error);
      alert('Ошибка при удалении товара');
    }
  };

  const handleSubmit = async (payload) => {
    try {
      if (modalMode === 'create') {
        const newProduct = await api.createProduct(payload);
        setProducts((prev) => [newProduct, ...prev]);
      } else {
        const updatedProduct = await api.updateProduct(payload.id, payload);
        setProducts((prev) => prev.map((item) => item.id === payload.id ? updatedProduct : item));
      }

      closeModal();
    } catch (error) {
      console.error(error);
      alert('Ошибка при сохранении товара');
    }
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container header__inner">
          <div>
            <div className="brand">My Shop</div>
            <div className="brandSub">React + Express интернет-магазин</div>
          </div>
          <button className="btn btn--primary" onClick={openCreate}>
            + Добавить товар
          </button>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="hero">
            <h1 className="title">Каталог товаров</h1>
            <p className="subtitle">
              В каталоге сейчас {products.length} товаров. Можно добавлять, редактировать и удалять карточки.
            </p>
          </div>

          {loading ? (
            <div className="empty">Загрузка...</div>
          ) : (
            <ProductList products={products} onEdit={openEdit} onDelete={handleDelete} />
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="container footer__inner">© 2026 My Shop</div>
      </footer>

      <ProductModal
        open={modalOpen}
        mode={modalMode}
        initialProduct={editingProduct}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

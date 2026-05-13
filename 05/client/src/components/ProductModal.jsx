import React, { useEffect, useState } from 'react';

const emptyForm = {
  title: '',
  category: '',
  description: '',
  price: '',
  stock: '',
  rating: '',
  photo: ''
};

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!open) return;

    if (initialProduct) {
      setForm({
        title: initialProduct.title ?? '',
        category: initialProduct.category ?? '',
        description: initialProduct.description ?? '',
        price: String(initialProduct.price ?? ''),
        stock: String(initialProduct.stock ?? ''),
        rating: String(initialProduct.rating ?? ''),
        photo: initialProduct.photo ?? ''
      });
    } else {
      setForm(emptyForm);
    }
  }, [open, initialProduct]);

  if (!open) return null;

  const title = mode === 'edit' ? 'Редактирование товара' : 'Добавление товара';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = form.title.trim();
    const trimmedCategory = form.category.trim();
    const trimmedDescription = form.description.trim();
    const parsedPrice = Number(form.price);
    const parsedStock = Number(form.stock);
    const parsedRating = form.rating === '' ? 0 : Number(form.rating);

    if (!trimmedTitle || !trimmedCategory || !trimmedDescription) {
      alert('Заполни название, категорию и описание');
      return;
    }

    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      alert('Цена должна быть корректным числом');
      return;
    }

    if (!Number.isFinite(parsedStock) || parsedStock < 0) {
      alert('Количество на складе должно быть корректным числом');
      return;
    }

    if (!Number.isFinite(parsedRating) || parsedRating < 0 || parsedRating > 5) {
      alert('Рейтинг должен быть от 0 до 5');
      return;
    }

    onSubmit({
      id: initialProduct?.id,
      title: trimmedTitle,
      category: trimmedCategory,
      description: trimmedDescription,
      price: parsedPrice,
      stock: parsedStock,
      rating: parsedRating,
      photo: form.photo.trim()
    });
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__title">{title}</div>
          <button className="iconBtn" onClick={onClose} type="button">✕</button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label className="label">
            Название
            <input className="input" name="title" value={form.title} onChange={handleChange} />
          </label>

          <label className="label">
            Категория
            <input className="input" name="category" value={form.category} onChange={handleChange} />
          </label>

          <label className="label">
            Описание
            <textarea className="input input--textarea" name="description" value={form.description} onChange={handleChange} />
          </label>

          <div className="formRow">
            <label className="label">
              Цена
              <input className="input" name="price" value={form.price} onChange={handleChange} inputMode="numeric" />
            </label>

            <label className="label">
              Количество
              <input className="input" name="stock" value={form.stock} onChange={handleChange} inputMode="numeric" />
            </label>
          </div>

          <div className="formRow">
            <label className="label">
              Рейтинг
              <input className="input" name="rating" value={form.rating} onChange={handleChange} inputMode="decimal" />
            </label>

            <label className="label">
              Фото (URL)
              <input className="input" name="photo" value={form.photo} onChange={handleChange} />
            </label>
          </div>

          <div className="modal__footer">
            <button type="button" className="btn" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn btn--primary">
              {mode === 'edit' ? 'Сохранить' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

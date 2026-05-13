import React from 'react';

export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article className="productCard">
      <div className="productCard__imageWrap">
        {product.photo ? (
          <img className="productCard__image" src={product.photo} alt={product.title} />
        ) : (
          <div className="productCard__placeholder">Нет фото</div>
        )}
      </div>

      <div className="productCard__body">
        <div className="productCard__top">
          <span className="productCard__category">{product.category}</span>
          <span className="productCard__rating">★ {product.rating ?? 0}</span>
        </div>

        <h2 className="productCard__title">{product.title}</h2>
        <p className="productCard__description">{product.description}</p>

        <div className="productCard__meta">
          <div><strong>Цена:</strong> {product.price} ₽</div>
          <div><strong>На складе:</strong> {product.stock} шт.</div>
          <div><strong>ID:</strong> {product.id}</div>
        </div>

        <div className="productCard__actions">
          <button className="btn" onClick={() => onEdit(product)}>
            Редактировать
          </button>
          <button className="btn btn--danger" onClick={() => onDelete(product.id)}>
            Удалить
          </button>
        </div>
      </div>
    </article>
  );
}

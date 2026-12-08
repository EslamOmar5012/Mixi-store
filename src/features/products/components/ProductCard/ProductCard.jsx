import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';
import Button from '@/components/ui/Button/Button';
import './ProductCard.css';

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="card" style={{ '--c': product.color }}>
      <div
        className="pic"
        role="img"
        aria-label={product.name}
        style={{ '--x': product.spriteX }}
      />
      <div className="info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="row">
          <span className="price">{formatCurrency(product.price)}</span>
          <Button onClick={() => onAdd(product.id)}>Add to cart</Button>
        </div>
      </div>
    </article>
  );
}

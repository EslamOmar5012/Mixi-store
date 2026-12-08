import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';
import './CartItem.css';

export default function CartItem({ product, qty, onIncrement, onDecrement }) {
  return (
    <div className="it">
      <div>
        {product.name}
        <br />
        <small>{formatCurrency(product.price)}</small>
      </div>
      <div className="q">
        <button onClick={() => onDecrement(product.id)} aria-label="Remove one">
          −
        </button>
        <span>{qty}</span>
        <button onClick={() => onIncrement(product.id)} aria-label="Add one">
          +
        </button>
      </div>
    </div>
  );
}

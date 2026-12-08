import React from 'react';
import { siteConfig } from '@/config/siteConfig';
import { useCart } from '@/context/CartContext';
import { PRODUCTS } from '@/features/products/data/products';
import ProductCard from '@/features/products/components/ProductCard/ProductCard';
import './ProductGrid.css';

export default function ProductGrid() {
  const { addItem } = useCart();

  return (
    <section id="shop">
      <h2>Our flavors</h2>
      <p className="sub">
        Each cup is {siteConfig.cupWeight}. Pick your favorites and order by
        WhatsApp.
      </p>
      <div className="grid">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addItem} />
        ))}
      </div>
    </section>
  );
}

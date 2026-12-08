import { siteConfig } from '@/config/siteConfig';
import { formatCurrency } from '@/utils/formatCurrency';

export function buildWhatsappUrl({ cartItems, totalPrice, name = '', address = '' }) {
  if (!cartItems.length) return '#';

  const trimmedName = name.trim();
  const trimmedAddress = address.trim();

  const itemsLines = cartItems.map(
    ({ product, qty }) =>
      `• ${qty} x ${product.name} (${formatCurrency(product.price * qty)})`
  );

  const lines = [
    "Hello Mixi, I'd like to place an order:",
    '',
    ...itemsLines,
    '',
    `Total: ${formatCurrency(totalPrice)}`,
    `Name: ${trimmedName || 'Not provided'}`,
    `Address: ${trimmedAddress || 'Not provided'}`,
  ];

  const encodedMessage = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}
```[cite: 64]

---

### 2. `src/features/cart/components/CartDrawer/CartDrawer.jsx`

```javascript
import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { formatCurrency } from '@/utils/formatCurrency';
import { buildWhatsappUrl } from '@/features/cart/utils/buildWhatsappUrl';
import CartItem from '@/features/cart/components/CartItem/CartItem';
import Button from '@/components/ui/Button/Button';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    cartItems,
    totalPrice,
    isCartOpen,
    closeCart,
    incrementItem,
    decrementItem,
  } = useCart();

  const [customer, setCustomer] = useLocalStorage(STORAGE_KEYS.CUSTOMER_INFO, {
    name: '',
    address: '',
  });
  const [error, setError] = useState('');

  useEscapeKey(isCartOpen, closeCart);

  const whatsappHref = buildWhatsappUrl({
    cartItems,
    totalPrice,
    name: customer.name,
    address: customer.address,
  });

  const handleSendOrder = (e) => {
    if (!cartItems.length) {
      e.preventDefault();
      setError('Please add at least one flavor to your cart.');
      return;
    }

    if (!customer.name.trim() || !customer.address.trim()) {
      e.preventDefault();
      setError('Please enter your name and delivery address before sending.');
      return;
    }

    setError('');
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${isCartOpen ? 'open' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`drawer ${isCartOpen ? 'open' : ''}`}
        aria-label="Cart"
        aria-hidden={!isCartOpen}
      >
        <div className="drawer-header">
          <h3>Your cart</h3>
          <Button onClick={closeCart}>Close</Button>
        </div>

        <div className="items">
          {cartItems.length > 0 ? (
            cartItems.map(({ product, qty }) => (
              <CartItem
                key={product.id}
                product={product}
                qty={qty}
                onIncrement={incrementItem}
                onDecrement={decrementItem}
              />
            ))
          ) : (
            <p className="empty">Your cart is empty. Add a flavor to start.</p>
          )}
        </div>

        <div className="total">
          <span>Total</span>
          <span>{formatCurrency(totalPrice)}</span>
        </div>

        <input
          type="text"
          placeholder="Your name"
          aria-label="Your name"
          autoComplete="name"
          value={customer.name}
          onChange={(e) => {
            if (error) setError('');
            setCustomer((prev) => ({ ...prev, name: e.target.value }));
          }}
        />
        <input
          type="text"
          placeholder="Delivery address"
          aria-label="Delivery address"
          autoComplete="street-address"
          value={customer.address}
          onChange={(e) => {
            if (error) setError('');
            setCustomer((prev) => ({ ...prev, address: e.target.value }));
          }}
        />

        {error && (
          <p className="cart-error" role="alert">
            {error}
          </p>
        )}

        <Button
          as="a"
          className="wa"
          href={whatsappHref}
          target={cartItems.length ? '_blank' : undefined}
          rel={cartItems.length ? 'noopener noreferrer' : undefined}
          onClick={handleSendOrder}
        >
          Send order on WhatsApp
        </Button>
      </aside>
    </>
  );
}
```[cite: 66]

---

### 3. `src/features/cart/components/CartDrawer/CartDrawer.css`

Add the `.cart-error` style block at the end of `CartDrawer.css`:

```css
.cart-error {
  color: #f28b82;
  font-size: 13px;
  margin: 4px 0 8px;
}
```[cite: 65]
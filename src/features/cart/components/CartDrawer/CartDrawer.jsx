import React from 'react';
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

  useEscapeKey(isCartOpen, closeCart);

  const whatsappHref = buildWhatsappUrl({
    cartItems,
    totalPrice,
    name: customer.name,
    address: customer.address,
  });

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
          placeholder="Your name"
          autoComplete="name"
          value={customer.name}
          onChange={(e) =>
            setCustomer((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <input
          placeholder="Delivery address"
          autoComplete="street-address"
          value={customer.address}
          onChange={(e) =>
            setCustomer((prev) => ({ ...prev, address: e.target.value }))
          }
        />
        <Button
          as="a"
          className="wa"
          href={whatsappHref}
          target={cartItems.length ? '_blank' : undefined}
          rel={cartItems.length ? 'noopener noreferrer' : undefined}
          onClick={(e) => {
            if (!cartItems.length) e.preventDefault();
          }}
        >
          Send order on WhatsApp
        </Button>
      </aside>
    </>
  );
}

import React from 'react';
import { siteConfig } from '@/config/siteConfig';
import { useCart } from '@/context/CartContext';
import Button from '@/components/ui/Button/Button';
import './Header.css';

export default function Header() {
  const { totalCount, openCart } = useCart();

  return (
    <header className="bar">
      <a className="logo" href="#top">
        {siteConfig.brandName}
      </a>
      <Button onClick={openCart} aria-label="Open cart">
        Cart (<span>{totalCount}</span>)
      </Button>
    </header>
  );
}

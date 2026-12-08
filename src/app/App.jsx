import React from 'react';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import Hero from '@/features/hero/components/Hero';
import ProductGrid from '@/features/products/components/ProductGrid/ProductGrid';
import FeatureHighlight from '@/features/showcase/components/FeatureHighlight/FeatureHighlight';
import GallerySection from '@/features/showcase/components/GallerySection/GallerySection';
import CartDrawer from '@/features/cart/components/CartDrawer/CartDrawer';

export default function App() {
  return (
    <CartProvider>
      <Header />
      <main id="top">
        <Hero />
        <ProductGrid />
        <FeatureHighlight />
        <GallerySection />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}

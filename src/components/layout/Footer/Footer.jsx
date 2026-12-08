import React from 'react';
import { siteConfig } from '@/config/siteConfig';
import './Footer.css';

export default function Footer() {
  return (
    <footer>
      <span>
        {siteConfig.brandName} · {siteConfig.arabicTagline}
      </span>
      <span>{siteConfig.deliveryArea}</span>
    </footer>
  );
}

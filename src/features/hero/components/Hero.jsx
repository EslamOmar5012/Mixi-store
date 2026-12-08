import React from 'react';
import { siteConfig } from '@/config/siteConfig';
import Button from '@/components/ui/Button/Button';
import './Hero.css';

export default function Hero() {
  return (
    <div className="hero">
      <div>
        <h1>Frozen fruit, finished with premium sauce.</h1>
        <div className="ar">{siteConfig.arabicTagline}</div>
        <p>
          Real fruit, frozen at its best and layered with pistachio, chocolate,
          caramel and Biscoff. Grab a cup and eat it with a spoon.
        </p>
        <Button as="a" href="#shop">
          Shop flavors
        </Button>
      </div>
      <img
        src="/assets/images/hero-cups.jpg"
        alt="Four Mixi cups: pistachio, white chocolate berry, salted caramel, lotus biscoff"
      />
    </div>
  );
}

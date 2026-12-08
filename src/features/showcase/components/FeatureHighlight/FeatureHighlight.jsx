import React from 'react';
import './FeatureHighlight.css';

export default function FeatureHighlight() {
  return (
    <section className="feature">
      <img
        src="/assets/images/feature-pistachio.jpg"
        alt="Mixi Pistachio and Dark Chocolate cup with berries"
      />
      <div>
        <h2>Premium dessert, no baking needed</h2>
        <ul>
          <li>Whole berries, mango, banana and pineapple</li>
          <li>
            Rich sauces: pistachio, dark and white chocolate, salted caramel,
            Biscoff
          </li>
          <li>Sealed dome cup, ready to serve cold</li>
        </ul>
      </div>
    </section>
  );
}

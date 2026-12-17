import React from 'react';
import { products } from '../products';
import { categories, ProductCards } from './Products';

export default function Home({ shop, ...cardProps }) {
  return (
    <>
      <section className="hero">
        <small>BEAUTY & COSMETICS</small>
        <h1>Discover your natural beauty.</h1>
        <p>Makeup, skincare and everyday essentials for your routine.</p>
        <button onClick={() => shop('All')}>Shop now</button>
      </section>
      <h2>Shop by category</h2>
      <div className="categories">
        {categories.map(category => <button key={category} onClick={() => shop(category)}>{category}</button>)}
      </div>
      <h2>Featured products</h2>
      <ProductCards items={products.filter(product => [1, 2, 3, 4, 5].includes(product.id))} {...cardProps} />
    </>
  );
}

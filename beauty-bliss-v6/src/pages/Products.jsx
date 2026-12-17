import React from 'react';
import { products, productTypes } from '../products';
import { money } from '../auth';
export const categories = ['Makeup', 'Skincare', 'Haircare', 'Fragrance', 'Bodycare'];

export function ProductCards({ items, wish, add, toggle }) {
  return (
    <div className="grid">
      {items.map(product => (
        <article key={product.id}>
          <div className="product-art" role="img" aria-label={product.name}>{product.icon}</div>
          <small>{product.category} · {product.type}</small>
          <h3>{product.name}</h3>
          <strong>{money(product.price)}</strong>
          <div className="actions">
            <button onClick={() => add(product)}>Add to cart</button>
            <button className="outline" aria-label={'Toggle wishlist ' + product.name}
              onClick={() => toggle(product.id)}>{wish.includes(product.id) ? '♥' : '♡'}</button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Products({ search, setSearch, category, setCategory, type, setType, limit, setLimit, items, ...cardProps }) {
  return (
    <section>
      <h1>Our beauty products</h1>
      <div className="filters">
        <input aria-label="Search products" placeholder="Search products" value={search}
          onChange={event => setSearch(event.target.value)} />
        <select aria-label="Category" value={category} onChange={event => setCategory(event.target.value)}>
          {['All', ...categories].map(item => <option key={item}>{item}</option>)}
        </select>
        <select aria-label="Product type" value={type} onChange={event => setType(event.target.value)}>
          <option value="All">All product types</option>
          {productTypes.filter(kind => category === 'All' || products.some(product => product.type === kind && product.category === category)).map(kind => (
            <option key={kind}>{kind}</option>
          ))}
        </select>
        <select aria-label="Maximum price" value={limit} onChange={event => setLimit(event.target.value)}>
          <option value="All">All prices</option>
          {[400, 600, 1000].map(price => <option key={price} value={price}>Up to ₹{price}</option>)}
        </select>
      </div>
      <p>{items.length} products found</p>
      {items.length ? <ProductCards items={items} {...cardProps} /> : <p>No products found.</p>}
    </section>
  );
}

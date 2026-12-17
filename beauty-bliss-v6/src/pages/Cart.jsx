import React from 'react';
import { products } from '../products';
import { money } from '../auth';

export default function Cart({ cart, quantity, remove, total, go }) {
  const items = products.filter(product => cart[product.id]);
  return (
    <section>
      <h1>Shopping cart</h1>
      {items.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          {items.map(product => (
            <div className="cartrow" key={product.id}>
              <div>
                <h3>{product.icon} {product.name}</h3>
                <p>Unit price: {money(product.price)}</p>
              </div>
              <div className="actions">
                <button onClick={() => quantity(product.id, -1)}>−</button>
                <span>{cart[product.id]}</span>
                <button onClick={() => quantity(product.id, 1)}>+</button>
              </div>
              <strong>{money(product.price * cart[product.id])}</strong>
              <button className="outline" onClick={() => remove(product.id)}>Remove</button>
            </div>
          ))}
          <h2>Total: {money(total)}</h2>
          {/* Open delivery details directly after login. */}
          <button onClick={() => go('Checkout')}>Buy Now</button>
        </>
      )}
      <button className="outline" onClick={() => go('Products')}>Continue shopping</button>
    </section>
  );
}

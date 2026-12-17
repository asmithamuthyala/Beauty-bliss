import React from 'react';
import { money } from '../auth';

export default function Checkout({ user, total, placeOrder }) {
  function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    placeOrder(data);
  }

  return (
    <section className="form">
      <h1>Checkout</h1>
      <p>Enter your delivery details below.</p>
      <form onSubmit={submit}>
        <label>Name<input name="name" defaultValue={user.name} required /></label>
        <label>Phone<input name="phone" type="tel" pattern="[0-9]{10}" required /></label>
        <label>House / flat number<input name="house" required /></label>
        <label>Street / area<textarea name="address" required /></label>
        <label>City<input name="city" required /></label>
        <label>State<input name="state" required /></label>
        <label>PIN code<input name="pin" pattern="[0-9]{6}" required /></label>
        <p>Cash on delivery (demo)</p>
        <h2>Total: {money(total)}</h2>
        <button>Place order</button>
      </form>
    </section>
  );
}

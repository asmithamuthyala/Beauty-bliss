import React from 'react';
import { money } from '../auth';

export default function MyOrders({ user, orders, go }) {
  if (!user) {
    return (
      <section className="form">
        <h1>My Orders</h1>
        <p>Login to view your previous orders.</p>
        <button onClick={() => go('OrdersLogin')}>Login</button>
      </section>
    );
  }

  return (
    <section className="orders-page">
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <div className="form">
          <h2>No orders yet</h2>
          <p>Your placed orders will appear here.</p>
          <button onClick={() => go('Products')}>Start shopping</button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <article className="order-card" key={order.id}>
              <div className="order-heading">
                <div>
                  <h3 className="order-id">Order ID: {order.id}</h3>
                  <p>{new Date(order.createdAt).toLocaleString('en-IN')}</p>
                </div>
                <span className="order-status">Order placed</span>
              </div>

              {order.items.map(item => (
                <div className="order-item" key={item.id}>
                  <span className="order-icon" aria-hidden="true">{item.icon}</span>
                  <div>
                    <h3>{item.name}</h3>
                    <p>Quantity: {item.quantity} × {money(item.price)}</p>
                  </div>
                  <strong>{money(item.price * item.quantity)}</strong>
                </div>
              ))}

              <div className="order-details">
                <div>
                  <h3>Delivery address</h3>
                  <p>{order.delivery.name}</p>
                  <p>{order.delivery.house}, {order.delivery.address}</p>
                  <p>{order.delivery.city}, {order.delivery.state} – {order.delivery.pin}</p>
                  <p>Phone: {order.delivery.phone}</p>
                </div>
                <div>
                  <p>Cash on delivery (demo)</p>
                  <h3>Total: {money(order.total)}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

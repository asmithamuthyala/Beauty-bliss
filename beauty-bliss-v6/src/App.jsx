import React, { useState, useEffect } from 'react';
import { products } from './products';
import { read, money } from './auth';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Products, { ProductCards } from './pages/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import { getOrders, saveOrder } from './orders';

export default function App() {
  const [page, setPage] = useState('Home');
  const [user, setUser] = useState(() => read('bb-user', null));
  const [cart, setCart] = useState(() => read('bb-user', null) ? read('bb-cart', {}) : {});
  const [wish, setWish] = useState(() => read('bb-wish', []));
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [limit, setLimit] = useState('All');
  const [message, setMessage] = useState('');
  const [order, setOrder] = useState(null);
  const [pendingProduct, setPendingProduct] = useState(null);
  const [orders, setOrders] = useState(() => getOrders(read('bb-user', null)?.email));
  const [afterLogin, setAfterLogin] = useState(null);

  // Keep cart and wishlist after a browser refresh.
  useEffect(() => { localStorage.setItem('bb-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('bb-wish', JSON.stringify(wish)); }, [wish]);

  function go(next) {
    if (next === 'OrdersLogin') {
      setPendingProduct(null);
      setAfterLogin('My Orders');
      next = 'Login';
    }
    if (!['Login', 'Register'].includes(next)) {
      setPendingProduct(null);
      setAfterLogin(null);
    }
    setPage(next);
    setMessage('');
    window.scrollTo(0, 0);
  }

  const count = Object.values(cart).reduce((sum, value) => sum + value, 0);
  const total = products.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0);

  // Update quantities without changing the original state object.
  function quantity(id, change) {
    setCart(old => {
      const next = { ...old };
      next[id] = (next[id] || 0) + change;
      if (next[id] <= 0) delete next[id];
      return next;
    });
  }

  function remove(id) {
    setCart(old => {
      const next = { ...old };
      delete next[id];
      return next;
    });
  }

  function add(product) {
    if (!user) {
      setAfterLogin(null);
      setPendingProduct(product);
      go('Login');
      setMessage('Please login to add ' + product.name + ' to your cart.');
      return;
    }
    quantity(product.id, 1);
    setMessage(product.name + ' added to cart');
  }

  function toggle(id) {
    setWish(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]);
  }

  // After login, add the pending product automatically.
  function authSuccess(account) {
    if (!account) {
      go('Login');
      setMessage('Registration successful. Please login.');
      return;
    }
    setUser(account);
    setOrders(getOrders(account.email));
    localStorage.setItem('bb-user', JSON.stringify(account));
    if (pendingProduct) {
      quantity(pendingProduct.id, 1);
      setPendingProduct(null);
      go('Cart');
      setMessage(pendingProduct.name + ' automatically added to cart.');
      return;
    }
    go(afterLogin || 'Products');
  }

  function logout() {
    setUser(null);
    setOrders([]);
    setOrder(null);
    setAfterLogin(null);
    setPendingProduct(null);
    localStorage.removeItem('bb-user');
    setCart({});
    setWish([]);
    go('Login');
  }

  function placeOrder(delivery) {
    if (!user || !count) return;
    const newOrder = {
      createdAt: new Date().toISOString(),
      total,
      id: 'BB-' + crypto.randomUUID().toUpperCase(),
      delivery,
      items: products.filter(product => cart[product.id]).map(product => ({
        ...product, quantity: cart[product.id]
      }))
    };
    try {
      setOrders(saveOrder(user.email, newOrder));
    } catch {
      setMessage('Unable to save your order. Please check browser storage and try again.');
      return;
    }
    setOrder(newOrder);
    setCart({});
    go('Success');
  }

  function shop(selected) {
    setCategory(selected);
    setType('All');
    setSearch('');
    setLimit('All');
    go('Products');
  }

  // Major feature 1: search and filter the product catalog.
  const filtered = products.filter(product =>
    `${product.name} ${product.type} ${product.category}`.toLowerCase().includes(search.trim().toLowerCase()) &&
    (category === 'All' || product.category === category) &&
    (type === 'All' || product.type === type) &&
    (limit === 'All' || product.price <= Number(limit))
  );
  const cardProps = { wish, add, toggle };

  return (
    <>
      <header>
        <button className="brand" onClick={() => go('Home')}>Beauty Bliss</button>
        <nav>
          {['Home', 'Products', 'Wishlist', 'Cart', 'My Orders'].map(item => (
            <button key={item} onClick={() => go(item)}>
              {item}{item === 'Cart' ? ` (${count})` : item === 'Wishlist' ? ` (${wish.length})` : ''}
            </button>
          ))}
          {user ? <><span>Hi, {user.name}</span><button onClick={logout}>Logout</button></> : (
            <><button onClick={() => go('Login')}>Login</button><button onClick={() => go('Register')}>Register</button></>
          )}
        </nav>
      </header>
      <main>
        {message && <p className="notice" role="status">{message}</p>}
        {page === 'Home' && <Home shop={shop} {...cardProps} />}
        {['Login', 'Register'].includes(page) && (
          <Auth key={page} mode={page} user={user} onSuccess={authSuccess} go={go} />
        )}
        {page === 'Products' && <Products items={filtered} search={search} setSearch={setSearch}
          category={category} setCategory={value => { setCategory(value); setType('All'); }} type={type} setType={setType} limit={limit} setLimit={setLimit} {...cardProps} />}
        {page === 'Wishlist' && <><h1>Your wishlist</h1><ProductCards items={products.filter(p => wish.includes(p.id))} {...cardProps} /></>}
        {page === 'Cart' && <Cart cart={cart} quantity={quantity} remove={remove} total={total} go={go} />}
        {page === 'My Orders' && <MyOrders user={user} orders={orders} go={go} />}
        {page === 'Checkout' && user && count > 0 && <Checkout user={user} total={total} placeOrder={placeOrder} />}
        {page === 'Success' && order && <section className="hero">
          <h1>Order placed successfully!</h1>
          <p className="order-id">Order ID: {order.id}</p>
          <p>Deliver to: {order.delivery.name}, {order.delivery.house}, {order.delivery.address}, {order.delivery.city}, {order.delivery.state} - {order.delivery.pin}</p>
          <p>Phone: {order.delivery.phone}</p>
          {order.items.map(item => (
            <p key={item.id}>{item.name} × {item.quantity} · {money(item.price * item.quantity)}</p>
          ))}
          <h2>Total: {money(order.total)}</h2>
          <p>This is a demo order. No payment or delivery will occur.</p>
          <button onClick={() => go('My Orders')}>View My Orders</button>
          <button className="outline" onClick={() => go('Products')}>Continue shopping</button>
        </section>}
      </main>
      <footer>Beauty Bliss · Your beauty, your confidence · Academic demo</footer>
    </>
  );
}

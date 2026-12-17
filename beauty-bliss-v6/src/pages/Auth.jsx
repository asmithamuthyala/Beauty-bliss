import React, { useState } from 'react';
import { read, hash, verify } from '../auth';

export default function Auth({ mode, user, onSuccess, go }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const register = mode === 'Register';

  // Validate registration or check the password against the saved account.
  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email')).trim().toLowerCase();
    const password = String(data.get('password'));
    setError('');
    setBusy(true);
    try {
      if (register) {
        const name = String(data.get('name')).trim();
        const users = read('bb-users', []);
        if (!name) throw new Error('Enter your name.');
        if (password !== data.get('confirm')) {
          throw new Error('Passwords do not match.');
        }
        if (users.some(item => item.email === email)) {
          throw new Error('Email already registered.');
        }
        const salt = crypto.randomUUID();
        users.push({ name, email, salt, hash: await hash(password, salt) });
        localStorage.setItem('bb-users', JSON.stringify(users));
        onSuccess(null);
      } else {
        const account = await verify(email, password);
        if (!account) {
          throw new Error('Invalid email or password. Please try again.');
        }
        onSuccess(account);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="form">
      <h1>{register ? 'Create account' : 'Welcome back'}</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <form onSubmit={submit}>
        {register && <label>Full name<input name="name" required /></label>}
        <label>Email
          <input name="email" type="email" required />
        </label>
        <label>Password
          <input name="password" type="password" minLength={6} required />
        </label>
        {register && <label>Confirm password<input name="confirm" type="password" required /></label>}
        <button disabled={busy}>{mode}</button>
      </form>
      <p>Use dummy credentials for this demo.</p>
      <button className="outline" onClick={() => go(register ? 'Login' : 'Register')}>
        {register ? 'Already registered? Login' : 'Create an account'}
      </button>
    </section>
  );
}

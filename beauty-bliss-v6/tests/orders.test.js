import test from 'node:test';
import assert from 'node:assert/strict';
import { getOrders, saveOrder } from '../src/orders.js';

test('orders persist, remain newest first, and are isolated by email', () => {
  const saved = new Map();
  globalThis.localStorage = {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value)
  };

  const first = { id: 'BB-1', total: 399, items: [{ id: 1, quantity: 1 }] };
  const second = { id: 'BB-2', total: 798, items: [{ id: 1, quantity: 2 }] };

  assert.deepEqual(getOrders('first@example.com'), []);
  saveOrder('first@example.com', first);
  saveOrder('first@example.com', second);

  assert.deepEqual(getOrders('FIRST@example.com'), [second, first]);
  assert.deepEqual(getOrders('second@example.com'), []);
  saveOrder('second@example.com', first);
  assert.deepEqual(getOrders('second@example.com'), [first]);
  assert.deepEqual(getOrders('first@example.com'), [second, first]);
  assert.deepEqual(getOrders(null), []);
});

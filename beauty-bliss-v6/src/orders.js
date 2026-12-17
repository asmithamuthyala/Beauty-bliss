// Store completed demo orders separately for each registered email.
function ordersKey(email) {
  return 'bb-orders:' + email.trim().toLowerCase();
}

export function getOrders(email) {
  if (!email) return [];

  try {
    const saved = JSON.parse(localStorage.getItem(ordersKey(email)) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Save before clearing the cart so confirmed orders are not lost on refresh.
export function saveOrder(email, order) {
  const previousOrders = getOrders(email);
  const nextOrders = [order, ...previousOrders];
  localStorage.setItem(ordersKey(email), JSON.stringify(nextOrders));
  return nextOrders;
}

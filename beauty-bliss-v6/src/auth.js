// Browser storage is used only for this academic demo.
export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function money(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

export async function hash(password, salt) {
  const data = new TextEncoder().encode(salt + password);
  const bytes = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(bytes), byte =>
    byte.toString(16).padStart(2, '0')
  ).join('');
}

export async function verify(email, password) {
  const users = read('bb-users', []);
  const found = users.find(user => user.email === email);
  if (!found || found.hash !== await hash(password, found.salt)) {
    return null;
  }
  return { name: found.name, email: found.email };
}

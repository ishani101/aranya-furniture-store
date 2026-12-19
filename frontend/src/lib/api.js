async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(path, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
    });
  } catch {
    throw new Error('Cannot reach the store server. Is "npm start" running?');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  categories: () => request('/api/categories'),
  products: (params = {}) => {
    const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null));
    return request('/api/products' + (q.toString() ? `?${q}` : ''));
  },
  product: (slug) => request(`/api/products/${encodeURIComponent(slug)}`),
  coupon: (code) => request('/api/coupon', { method: 'POST', body: JSON.stringify({ code }) }),
  order: (body) => request('/api/orders', { method: 'POST', body: JSON.stringify(body) }),
  subscribe: (body) => request('/api/subscribe', { method: 'POST', body: JSON.stringify(body) }),
  contact: (body) => request('/api/contact', { method: 'POST', body: JSON.stringify(body) })
};

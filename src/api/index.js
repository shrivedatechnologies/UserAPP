import { request } from './client';

/** One place for every backend call. Screens never build URLs themselves. */
export const api = {
  // auth
  register: (b) => request('/auth/register', { method: 'POST', body: b }),
  login: (identifier, password) => request('/auth/login', { method: 'POST', body: { identifier, password } }),
  refresh: (refreshToken) => request('/auth/refresh', { method: 'POST', body: { refreshToken } }),
  forgotPassword: (email) => request('/auth/forgot', { method: 'POST', body: { email } }),
  // discovery
  nearestMess: (lat, lng) => request(`/mess/nearest?lat=${lat}&lng=${lng}`),
  menu: (messId) => request(`/messes/${messId}/menu`),
  // orders (idempotencyKey: generate once per checkout attempt and reuse on retry)
  createOrder: (body, idempotencyKey) => request('/orders', { method: 'POST', body, headers: { 'Idempotency-Key': idempotencyKey } }),
  activeOrder: () => request('/orders/active'),
  order: (id) => request(`/orders/${id}`),
  // vip card
  vip: () => request('/vip'),
  vipPurchase: (body) => request('/vip/purchase', { method: 'POST', body }),
  vipSetPassword: (password) => request('/vip/password', { method: 'POST', body: { password } }),
  vipUnlock: (password) => request('/vip/unlock', { method: 'POST', body: { password } }),
};

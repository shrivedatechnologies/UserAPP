import { API_URL } from '../config/env';

let accessToken = null;
export const setToken = (t) => { accessToken = t; };
export const getToken = () => accessToken;

export class ApiError extends Error {
  constructor(status, code, message) { super(message || code); this.status = status; this.code = code; }
}

/** Thin fetch wrapper: JSON, bearer token, 10 s timeout, typed errors. */
export async function request(path, { method = 'GET', body, headers } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(`${API_URL}/v1${path}`, {
      method, signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}), ...headers },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 204) return null;
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new ApiError(res.status, data?.error || 'ERROR', data?.message);
    return data;
  } finally { clearTimeout(timer); }
}

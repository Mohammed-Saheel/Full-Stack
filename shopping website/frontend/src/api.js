export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export function productsUrl() {
  return `${API_BASE}/products`;
}

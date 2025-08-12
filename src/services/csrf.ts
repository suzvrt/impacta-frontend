import axios from 'axios';
import { API_CONFIG } from '../config/api';

// Lightweight CSRF token manager that does not depend on authApi to avoid cycles
const client = axios.create({
  baseURL: API_CONFIG.baseURL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

let csrfToken: string | null = null;

export const csrfService = {
  getToken(): string | null {
    return csrfToken;
  },

  async fetchToken(): Promise<string> {
    const res = await client.get<{ csrfToken: string }>('/auth/csrf');
    csrfToken = res.data.csrfToken;
    return csrfToken;
  },

  async ensureToken(): Promise<string> {
    if (!csrfToken) {
      await this.fetchToken();
    }
    return csrfToken as string;
  },

  clear(): void {
    csrfToken = null;
  },
};

export function isMutatingMethod(method?: string): boolean {
  if (!method) return false;
  const m = method.toLowerCase();
  return m === 'post' || m === 'put' || m === 'patch' || m === 'delete';
}



import { storage, storageKeys } from '@/data/storage';

/** Base URL of the Cloudflare Worker (see backend/). Empty → the app runs fully on local mock data. */
export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? '').replace(/\/+$/, '');
export const apiEnabled = API_URL.length > 0;

const TIMEOUT_MS = 8000;

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
  ) {
    super(`API ${status}: ${code}`);
  }
}

let deviceIdCache: string | null = null;

/** Anonymous id so guests can keep reservations on the server without an account. */
async function deviceId(): Promise<string> {
  if (deviceIdCache) return deviceIdCache;
  let id = await storage.get<string>(storageKeys.deviceId);
  if (!id) {
    id = Array.from({ length: 24 }, () => Math.floor(Math.random() * 36).toString(36)).join('');
    await storage.set(storageKeys.deviceId, id);
  }
  deviceIdCache = id;
  return id;
}

export const tokenStore = {
  get: () => storage.get<string>(storageKeys.token),
  set: (token: string) => storage.set(storageKeys.token, token),
  clear: () => storage.remove(storageKeys.token),
};

export async function api<T>(
  path: string,
  init: { method?: 'GET' | 'POST' | 'PATCH'; body?: unknown } = {},
): Promise<T> {
  const token = await tokenStore.get();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  else headers['X-Device-Id'] = await deviceId();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: init.method ?? 'GET',
      headers,
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new ApiError(res.status, (data as { error?: string }).error ?? 'error');
    return data as T;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Remote-first with graceful fallback: when the API is not configured, unreachable or failing (5xx)
 * the local mock answers instead, so the demo never breaks. Client errors (401/404/409…) are real
 * answers and are re-thrown to the caller.
 */
export async function remoteOr<T>(remote: () => Promise<T>, local: () => Promise<T>): Promise<T> {
  if (!apiEnabled) return local();
  try {
    return await remote();
  } catch (e) {
    if (e instanceof ApiError && e.status < 500) throw e;
    return local();
  }
}

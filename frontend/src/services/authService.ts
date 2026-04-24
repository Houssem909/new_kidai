// src/services/authService.ts
// All calls go to the Spring Boot auth backend on port 8080

const AUTH_BASE = 'http://localhost:8080/api/auth';

export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: AuthUser;
}

// ── Storage helpers ──────────────────────────────────────────────────────────
export const TOKEN_KEY = 'kidai_token';
export const REFRESH_KEY = 'kidai_refresh_token';
export const USER_KEY = 'kidai_user';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export function clearAuthStorage(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}

// ── Internal fetch helper ────────────────────────────────────────────────────
async function authFetch(endpoint: string, method: string, body?: object): Promise<unknown> {
  const res = await fetch(`${AUTH_BASE}${endpoint}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error((data as { message?: string }).message || 'An error occurred');
  return data;
}

// ── Auth API calls ───────────────────────────────────────────────────────────
export async function login(email: string, password: string): Promise<LoginResponse> {
  const data = await authFetch('/login', 'POST', { email, password });
  const response = data as LoginResponse;

  // Persist token + user
  localStorage.setItem(TOKEN_KEY, response.accessToken);
  localStorage.setItem(REFRESH_KEY, response.refreshToken);
  localStorage.setItem(USER_KEY, JSON.stringify(response.user));

  return response;
}

export async function logout(): Promise<void> {
  clearAuthStorage();
}

export async function forgotPassword(email: string): Promise<void> {
  await authFetch('/forgot-password', 'POST', { email });
}

export async function resetPassword(token: string, password: string, confirmPassword: string): Promise<void> {
  await authFetch('/reset-password', 'POST', { token, password, confirmPassword });
}

export async function validateResetToken(token: string): Promise<void> {
  await authFetch(`/reset-password/validate?token=${encodeURIComponent(token)}`, 'GET');
}

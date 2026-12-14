/**
 * MoksZen Authentication Service
 * Handles login, token storage, and auto-refresh.
 */

import { login as apiLogin, refreshToken as apiRefresh } from './api';

const TOKEN_KEYS = {
  accessToken: 'accessToken',
  refreshToken: 'refreshToken',
  user: 'user',
};

/**
 * Login the user and store tokens in localStorage.
 */
export async function loginUser(email, password) {
  const result = await apiLogin(email, password);

  if (result.success && result.data) {
    localStorage.setItem(TOKEN_KEYS.accessToken, result.data.accessToken);
    localStorage.setItem(TOKEN_KEYS.refreshToken, result.data.refreshToken);
    localStorage.setItem(TOKEN_KEYS.user, JSON.stringify(result.data));
  }

  return result;
}

/**
 * Logout the user by clearing stored tokens.
 */
export function logoutUser() {
  localStorage.removeItem(TOKEN_KEYS.accessToken);
  localStorage.removeItem(TOKEN_KEYS.refreshToken);
  localStorage.removeItem(TOKEN_KEYS.user);
}

/**
 * Check if user is logged in (has a stored token).
 */
export function isAuthenticated() {
  return !!localStorage.getItem(TOKEN_KEYS.accessToken);
}

/**
 * Get the current user from localStorage.
 */
export function getCurrentUser() {
  try {
    const user = localStorage.getItem(TOKEN_KEYS.user);
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}

/**
 * Attempt to refresh the access token.
 * Returns the new access token or null on failure.
 */
export async function tryRefreshToken() {
  const storedRefreshToken = localStorage.getItem(TOKEN_KEYS.refreshToken);
  if (!storedRefreshToken) return null;

  const result = await apiRefresh(storedRefreshToken);
  if (result.success && result.data) {
    localStorage.setItem(TOKEN_KEYS.accessToken, result.data.accessToken);
    localStorage.setItem(TOKEN_KEYS.refreshToken, result.data.refreshToken);
    return result.data.accessToken;
  }

  // Refresh failed - clear everything
  logoutUser();
  return null;
}

/**
 * Get the stored access token.
 */
export function getAccessToken() {
  return localStorage.getItem(TOKEN_KEYS.accessToken);
}


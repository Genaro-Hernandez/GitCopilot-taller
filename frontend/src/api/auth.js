import axios from 'axios'

/**
 * Axios instance that uses /api as base URL.
 * In development Vite proxies /api → http://localhost:8000.
 * In production nginx proxies /api → http://api:8000 (Docker network).
 */
const apiClient = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

/**
 * POST /auth/token
 * @param {string} username
 * @param {string} password
 * @returns {Promise<{access_token: string, refresh_token: string, token_type: string}>}
 */
export async function login(username, password) {
  const { data } = await apiClient.post('/auth/token', { username, password })
  return data
}

/**
 * POST /auth/refresh
 * @param {string} refresh_token
 * @returns {Promise<{access_token: string, refresh_token: string, token_type: string}>}
 */
export async function refreshToken(refresh_token) {
  const { data } = await apiClient.post('/auth/refresh', { refresh_token })
  return data
}

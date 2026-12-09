// One place for all backend calls. Every call returns the "data" part of a successful response,
// or throws an ApiError with a readable message, the HTTP status and (for forms) per-field messages.
export class ApiError extends Error {
  constructor(message, status = 0, details) {
    super(message)
    this.status = status
    this.details = details
  }
}

// In development, /api is forwarded by Vite. In production set VITE_API_URL to the deployed backend, e.g. https://my-api.onrender.com
const API = `${(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')}/api`

async function request(path, options) {
  let res
  try {
    res = await fetch(`${API}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options })
  } catch {
    throw new ApiError('Could not reach the server. Please check your connection and try again.')
  }
  let body = null
  try { body = await res.json() } catch { /* the response was not JSON */ }
  if (!res.ok || !body?.success) {
    throw new ApiError(body?.error?.message || 'Something went wrong. Please try again.', res.status, body?.error?.details)
  }
  return body.data
}

export const apiGet = (path) => request(path)
export const apiPost = (path, data) => request(path, { method: 'POST', body: JSON.stringify(data) })

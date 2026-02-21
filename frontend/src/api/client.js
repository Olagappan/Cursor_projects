const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message, { status, body } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.body = body
  }
}

export async function apiFetch(path, { method = 'GET', body, token, headers } = {}) {
  const url = `${BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`

  const res = await fetch(url, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  const contentType = res.headers.get('content-type') || ''
  const isJson = contentType.includes('application/json')
  const parsed = isJson ? await res.json().catch(() => null) : await res.text().catch(() => '')

  if (!res.ok) {
    const message =
      (parsed && typeof parsed === 'object' && parsed.detail) ||
      (typeof parsed === 'string' && parsed) ||
      `Request failed with status ${res.status}`
    throw new ApiError(message, { status: res.status, body: parsed })
  }

  return parsed
}


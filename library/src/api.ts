import type { AuthResponse, Book, LoginCredentials, RegisterCredentials } from './types'

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:5000'

const handleResponse = async (response: Response) => {
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(data?.message || 'Server error')
  }
  return data
}

const request = async (path: string, options: RequestInit = {}) => {
  const response = await fetch(`${API_BASE}${path}`, options)
  return handleResponse(response)
}

export const authApi = {
  login: (credentials: LoginCredentials) =>
    request('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    }) as Promise<AuthResponse>,

  register: (credentials: RegisterCredentials) =>
    request('/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    }),
}

export const booksApi = {
  getAll: (token: string) =>
    request('/books', {
      headers: { Authorization: `Bearer ${token}` },
    }) as Promise<Book[]>,

  create: (token: string, book: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>) =>
    request('/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(book),
    }) as Promise<Book>,

  update: (token: string, id: string, book: Partial<Omit<Book, 'id' | 'createdAt' | 'updatedAt'>>) =>
    request(`/books/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(book),
    }) as Promise<Book>,

  delete: (token: string, id: string) =>
    request(`/books/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }),

  updateStatus: (token: string, id: string, status: 'available' | 'borrowed') =>
    request(`/books/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    }) as Promise<Book>,
}

export interface User {
  id: string
  username: string
  role: 'admin' | 'user'
  createdAt: string
  updatedAt: string
}

export interface Book {
  id: string
  title: string
  author: string
  status: 'available' | 'borrowed'
  publishedYear: number
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface RegisterCredentials extends LoginCredentials {
  role?: 'user' | 'admin'
}

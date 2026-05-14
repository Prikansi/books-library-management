import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { AuthResponse, User } from './types'

interface AuthContextValue {
  user: User | null
  token: string | null
  login: (auth: AuthResponse) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  token: null,
  login: () => {},
  logout: () => {},
})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === 'undefined') return null
    const stored = localStorage.getItem('library-user')
    return stored ? JSON.parse(stored) as User : null
  })
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('library-token')
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('library-user', JSON.stringify(user))
    } else {
      localStorage.removeItem('library-user')
    }

    if (token) {
      localStorage.setItem('library-token', token)
    } else {
      localStorage.removeItem('library-token')
    }
  }, [user, token])

  const login = (auth: AuthResponse) => {
    setUser(auth.user)
    setToken(auth.token)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
  }

  const value = useMemo(
    () => ({ user, token, login, logout }),
    [user, token],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)

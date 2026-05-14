import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../api'
import { useAuth } from '../AuthContext'
import type { LoginCredentials, RegisterCredentials } from '../types'

type View = 'login' | 'register'

const AuthForm = ({
  mode,
  onSubmit,
  error,
}: {
  mode: View
  onSubmit: (data: LoginCredentials | RegisterCredentials) => Promise<void>
  error: string | null
}) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'user' | 'admin'>('user')

  return (
    <div className='w-full max-w-md rounded-3xl border border-slate-700 bg-slate-950/90 p-6 shadow-xl shadow-slate-900/40'>
      <h2 className='mb-4 text-2xl font-semibold text-slate-100'>
        {mode === 'login' ? 'Sign in to your account' : 'Create a new account'}
      </h2>
      <div className='space-y-4'>
        <label className='block text-sm text-slate-300'>
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
            placeholder='Enter username'
          />
        </label>
        <label className='block text-sm text-slate-300'>
          Password
          <input
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
            placeholder='Enter password'
          />
        </label>
        {mode === 'register' && (
          <label className='block text-sm text-slate-300'>
            Role
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'user' | 'admin')}
              className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
            >
              <option value='user'>User</option>
              <option value='admin'>Admin</option>
            </select>
          </label>
        )}

        {error && <p className='rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-200'>{error}</p>}

        <button
          type='button'
          onClick={() => onSubmit({ username, password, ...(mode === 'register' ? { role } : {}) })}
          className='cursor-pointer w-full rounded-2xl bg-cyan-500 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400'
        >
          {mode === 'login' ? 'Login' : 'Register'}
        </button>
      </div>
    </div>
  )
}

export const Login = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [view, setView] = useState<View>('login')
  const [error, setError] = useState<string | null>(null)

  const handleAuth = async (credentials: LoginCredentials | RegisterCredentials) => {
    try {
      if ('role' in credentials) {
        await authApi.register(credentials)
        setView('login')
        setError('Registration successful. Please login.')
        return
      }

      const result = await authApi.login(credentials)
      login(result)
      navigate('/books')
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed')
    }
  }

  return (
    <div className='min-h-screen bg-slate-950/95 text-slate-100'>
      <div className='mx-auto max-w-5xl px-4 py-12 sm:px-6'>
        <div className='rounded-[2rem] border border-slate-700 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/50'>
          <div className='flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between'>
            <div className='max-w-2xl'>
              <p className='text-sm uppercase tracking-[0.35em] text-cyan-300'>Library Management</p>
              <h1 className='mt-4 text-4xl font-semibold text-slate-100 sm:text-5xl'>Login or register to continue</h1>
              <p className='mt-4 max-w-xl text-slate-400'>Use registration first, then login. Admin users can manage books, while regular users can borrow and return books.</p>
            </div>

            <div className='flex flex-wrap gap-3'>
              <button
                onClick={() => { setView('login'); setError(null) }}
                className={`rounded-3xl px-6 py-3 cursor-pointer text-sm font-semibold transition ${view === 'login' ? 'bg-cyan-500 text-slate-950' : 'border border-slate-700 bg-slate-950 text-slate-100 hover:border-cyan-400'}`}
              >
                Login
              </button>
              <button
                onClick={() => { setView('register'); setError(null) }}
                className={`rounded-3xl px-6 py-3 cursor-pointer text-sm font-semibold transition ${view === 'register' ? 'bg-cyan-500 text-slate-950' : 'border border-slate-700 bg-slate-950 text-slate-100 hover:border-cyan-400'}`}
              >
                Register
              </button>
            </div>
          </div>

          <div className='mt-10'>
            {error && <div className='rounded-3xl bg-red-500/10 px-4 py-3 text-sm text-red-200'>{error}</div>}
            <div className='mt-6'>
              <AuthForm mode={view} onSubmit={handleAuth} error={error} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
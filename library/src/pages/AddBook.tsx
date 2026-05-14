import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { booksApi } from '../api'
import { useAuth } from '../AuthContext'

type BookFormState = {
  title: string
  author: string
  publishedYear: string
  status: 'available' | 'borrowed'
}

const initialBookForm: BookFormState = {
  title: '',
  author: '',
  publishedYear: '',
  status: 'available',
}

export const AddBook = () => {
  const { token } = useAuth()
  const navigate = useNavigate()
  const [bookForm, setBookForm] = useState(initialBookForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (!token) return
    if (!bookForm.title || !bookForm.author || !bookForm.publishedYear) {
      setError('Please provide title, author, and year.')
      return
    }

    setLoading(true)
    try {
      await booksApi.create(token, {
        title: bookForm.title,
        author: bookForm.author,
        publishedYear: Number(bookForm.publishedYear),
        status: bookForm.status,
      })
      navigate('/books')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add book')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6'>
      <header className='rounded-3xl border border-slate-700 bg-slate-950/90 p-5 shadow-xl shadow-slate-900/40'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Add Book</p>
            <h1 className='mt-2 text-3xl font-semibold text-slate-100'>Add New Book</h1>
          </div>
        </div>
      </header>

      <div className='rounded-3xl border border-slate-700 bg-slate-950/90 p-6 shadow-xl shadow-slate-900/40'>
        <div className='space-y-4'>
          <label className='block text-sm text-slate-300'>
            Title
            <input
              value={bookForm.title}
              onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
              className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
              placeholder='Enter book title'
            />
          </label>
          <label className='block text-sm text-slate-300'>
            Author
            <input
              value={bookForm.author}
              onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
              className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
              placeholder='Enter author name'
            />
          </label>
          <label className='block text-sm text-slate-300'>
            Published Year
            <input
              type='number'
              value={bookForm.publishedYear}
              onChange={(e) => setBookForm({ ...bookForm, publishedYear: e.target.value })}
              className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
              placeholder='Enter published year'
            />
          </label>
          <label className='block text-sm text-slate-300'>
            Status
            <select
              value={bookForm.status}
              onChange={(e) => setBookForm({ ...bookForm, status: e.target.value as 'available' | 'borrowed' })}
              className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
            >
              <option value='available'>Available</option>
              <option value='borrowed'>Borrowed</option>
            </select>
          </label>
          {error && <p className='rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-200'>{error}</p>}
          <div className='flex flex-wrap gap-3'>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className='cursor-pointer rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50'
            >
              {loading ? 'Adding...' : 'Add Book'}
            </button>
            <button
              onClick={() => navigate('/books')}
              className='cursor-pointer rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300'
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
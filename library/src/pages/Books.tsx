import { useEffect, useState } from 'react'
import { booksApi } from '../api'
import { useAuth } from '../AuthContext'
import type { Book } from '../types'

export const Books = () => {
  const { token } = useAuth()
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const loadBooks = async () => {
    if (!token) return
    setLoading(true)
    try {
      const result = await booksApi.getAll(token)
      setBooks(result)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load books')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBooks()
  }, [token])

  const handleBorrow = async (book: Book) => {
    if (!token) return
    try {
      await booksApi.updateStatus(token, book.id, 'borrowed')
      await loadBooks()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to borrow book')
    }
  }

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className='mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6'>
      <header className='rounded-3xl border border-slate-700 bg-slate-950/90 p-5 shadow-xl shadow-slate-900/40'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Books</p>
            <h1 className='mt-2 text-3xl font-semibold text-slate-100'>Browse Available Books</h1>
          </div>
        </div>
      </header>

      <div className='space-y-4'>
        <div className='rounded-3xl border border-slate-700 bg-slate-950/90 p-6 shadow-xl shadow-slate-900/40'>
          <div className='mb-4'>
            <label className='block text-sm text-slate-300'>
              Search by title or author
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
                placeholder='Search books...'
              />
            </label>
          </div>

          {loading && <div className='text-slate-300'>Loading books...</div>}
          {error && <div className='rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-200'>{error}</div>}

          <div className='grid gap-4'>
            {filteredBooks.map((book) => (
              <div key={book.id} className='rounded-3xl border border-slate-700 bg-slate-900/80 p-5'>
                <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                  <div>
                    <h3 className='text-xl font-semibold text-slate-100'>{book.title}</h3>
                    <p className='text-sm text-slate-400'>By {book.author}</p>
                    <p className='mt-2 text-sm text-slate-400'>Published: {book.publishedYear}</p>
                  </div>
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${book.status === 'available' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-orange-500/10 text-orange-300'}`}>
                      {book.status}
                    </span>
                    {book.status === 'available' && (
                      <button
                        onClick={() => handleBorrow(book)}
                        className='cursor-pointer rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400'
                      >
                        Borrow
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!filteredBooks.length && !loading && (
            <div className='rounded-3xl border border-slate-700 bg-slate-950/90 p-6 text-slate-300'>
              {searchTerm ? 'No books match your search.' : 'No books available.'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
import { useEffect, useState } from 'react'
import { booksApi } from '../api'
import { useAuth } from '../AuthContext'
import type { Book } from '../types'

export const BorrowedBooks = () => {
  const { token } = useAuth()
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadBooks = async () => {
    if (!token) return
    setLoading(true)
    try {
      const result = await booksApi.getAll(token)
      // Filter to show only borrowed books
      setBooks(result.filter(book => book.status === 'borrowed'))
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

  const handleReturn = async (book: Book) => {
    if (!token) return
    try {
      await booksApi.updateStatus(token, book.id, 'available')
      await loadBooks()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to return book')
    }
  }

  return (
    <div className='mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6'>
      <header className='rounded-3xl border border-slate-700 bg-slate-950/90 p-5 shadow-xl shadow-slate-900/40'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Borrowed Books</p>
            <h1 className='mt-2 text-3xl font-semibold text-slate-100'>Your Borrowed Books</h1>
          </div>
        </div>
      </header>

      <div className='space-y-4'>
        <div className='rounded-3xl border border-slate-700 bg-slate-950/90 p-6 shadow-xl shadow-slate-900/40'>
          {loading && <div className='text-slate-300'>Loading books...</div>}
          {error && <div className='rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-200'>{error}</div>}

          <div className='grid gap-4'>
            {books.map((book) => (
              <div key={book.id} className='rounded-3xl border border-slate-700 bg-slate-900/80 p-5'>
                <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                  <div>
                    <h3 className='text-xl font-semibold text-slate-100'>{book.title}</h3>
                    <p className='text-sm text-slate-400'>By {book.author}</p>
                    <p className='mt-2 text-sm text-slate-400'>Published: {book.publishedYear}</p>
                  </div>
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className='rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300'>
                      Borrowed
                    </span>
                    <button
                      onClick={() => handleReturn(book)}
                      className='cursor-pointer rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400'
                    >
                      Return
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!books.length && !loading && (
            <div className='rounded-3xl border border-slate-700 bg-slate-950/90 p-6 text-slate-300'>
              You haven't borrowed any books yet.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
import { useEffect, useState } from 'react'
import { booksApi } from '../api'
import { useAuth } from '../AuthContext'
import type { Book } from '../types'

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

export const ManageBooks = () => {
  const { token } = useAuth()
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [bookForm, setBookForm] = useState(initialBookForm)
  const [editingBook, setEditingBook] = useState<Book | null>(null)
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

  const resetForm = () => {
    setBookForm(initialBookForm)
    setEditingBook(null)
  }

  const handleSubmit = async () => {
    if (!token) return
    if (!bookForm.title || !bookForm.author || !bookForm.publishedYear) {
      setError('Please provide title, author, and year.')
      return
    }

    try {
      if (editingBook) {
        await booksApi.update(token, editingBook.id, {
          title: bookForm.title,
          author: bookForm.author,
          publishedYear: Number(bookForm.publishedYear),
          status: bookForm.status,
        })
      } else {
        await booksApi.create(token, {
          title: bookForm.title,
          author: bookForm.author,
          publishedYear: Number(bookForm.publishedYear),
          status: bookForm.status,
        })
      }
      resetForm()
      await loadBooks()
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save book')
    }
  }

  const handleEdit = (book: Book) => {
    setEditingBook(book)
    setBookForm({
      title: book.title,
      author: book.author,
      publishedYear: String(book.publishedYear),
      status: book.status,
    })
  }

  const handleDelete = async (book: Book) => {
    if (!token) return
    if (!confirm(`Are you sure you want to delete "${book.title}"?`)) return
    try {
      await booksApi.delete(token, book.id)
      await loadBooks()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete book')
    }
  }

  const handleStatus = async (book: Book) => {
    if (!token) return
    try {
      const nextStatus = book.status === 'available' ? 'borrowed' : 'available'
      await booksApi.updateStatus(token, book.id, nextStatus)
      await loadBooks()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status')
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
            <p className='text-sm uppercase tracking-[0.3em] text-cyan-300'>Manage Books</p>
            <h1 className='mt-2 text-3xl font-semibold text-slate-100'>Admin Book Management</h1>
          </div>
        </div>
      </header>

      <section className='grid gap-6 xl:grid-cols-[1.2fr_0.8fr]'>
        <div className='space-y-4'>
          <div className='rounded-3xl border border-slate-700 bg-slate-950/90 p-6 shadow-xl shadow-slate-900/40'>
            <div className='mb-4 flex items-center justify-between gap-4'>
              <div>
                <p className='text-sm text-slate-400'>All Books</p>
                <h2 className='text-2xl font-semibold text-slate-100'>Manage Collection</h2>
              </div>
              <span className='rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200'>Total {books.length}</span>
            </div>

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
                      <button
                        onClick={() => handleStatus(book)}
                        className='cursor-pointer rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400'
                      >
                        {book.status === 'available' ? 'Mark Borrowed' : 'Mark Available'}
                      </button>
                    </div>
                  </div>

                  <div className='mt-4 flex flex-wrap gap-3'>
                    <button
                      onClick={() => handleEdit(book)}
                      className='cursor-pointer rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300'
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(book)}
                      className='cursor-pointer rounded-2xl border border-red-500 bg-red-500/10 px-4 py-2 text-sm text-red-200 transition hover:bg-red-500/20'
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {!filteredBooks.length && !loading && (
            <div className='rounded-3xl border border-slate-700 bg-slate-950/90 p-6 text-slate-300'>
              {searchTerm ? 'No books match your search.' : 'No books found. Add some books using the form.'}
            </div>
          )}
        </div>

        <div className='rounded-3xl border border-slate-700 bg-slate-950/90 p-6 shadow-xl shadow-slate-900/40'>
          <h2 className='mb-4 text-xl font-semibold text-slate-100'>
            {editingBook ? 'Edit Book' : 'Add New Book'}
          </h2>
          <div className='space-y-4'>
            <label className='block text-sm text-slate-300'>
              Title
              <input
                value={bookForm.title}
                onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
              />
            </label>
            <label className='block text-sm text-slate-300'>
              Author
              <input
                value={bookForm.author}
                onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
              />
            </label>
            <label className='block text-sm text-slate-300'>
              Published Year
              <input
                type='number'
                value={bookForm.publishedYear}
                onChange={(e) => setBookForm({ ...bookForm, publishedYear: e.target.value })}
                className='mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400 focus:outline-none'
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
            <div className='flex flex-wrap gap-3'>
              <button
                onClick={handleSubmit}
                className='cursor-pointer rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400'
              >
                {editingBook ? 'Update book' : 'Add book'}
              </button>
              {editingBook && (
                <button
                  onClick={resetForm}
                  className='cursor-pointer rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300'
                >
                  Cancel
                </button>
              )}
            </div>
            {editingBook && <p className='text-sm text-slate-400'>Editing book: {editingBook.title}</p>}
          </div>
        </div>
      </section>
    </div>
  )
}
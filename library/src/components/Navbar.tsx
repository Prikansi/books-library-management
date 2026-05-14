import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!user) return null

  const isActive = (path: string) => location.pathname === path

  const navLinkClass = (path: string) =>
    `transition-colors font-medium ${
      isActive(path)
        ? 'text-cyan-300 border-b-2 border-cyan-300 pb-1'
        : 'text-slate-300 hover:text-cyan-300'
    }`

  return (
    <nav className="bg-slate-950/90 border-b border-slate-700 shadow-md">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center space-x-8">
            <Link
              to="/books"
              className="text-2xl font-bold text-cyan-300 tracking-wide"
            >
              Library
            </Link>

            <div className="flex items-center space-x-6">
              <Link to="/books" className={navLinkClass('/books')}>
                Books
              </Link>

              <Link
                to="/borrowed-books"
                className={navLinkClass('/borrowed-books')}
              >
                Borrowed Books
              </Link>

              {user.role === 'admin' && (
                <>
                  <Link
                    to="/add-book"
                    className={navLinkClass('/add-book')}
                  >
                    Add Book
                  </Link>

                  <Link
                    to="/manage-books"
                    className={navLinkClass('/manage-books')}
                  >
                    Manage Books
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-300">
              Welcome,{' '}
              <span className="font-semibold text-cyan-300">
                {user.username}
              </span>{' '}
              ({user.role})
            </span>

            <button
              onClick={handleLogout}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-100 transition-all hover:border-cyan-400 hover:text-cyan-300"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
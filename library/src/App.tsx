import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './AuthContext'
import { Navbar } from './components/Navbar'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Login } from './pages/Login'
import { Books } from './pages/Books'
import { BorrowedBooks } from './pages/BorrowedBooks'
import { AddBook } from './pages/AddBook'
import { ManageBooks } from './pages/ManageBooks'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className='min-h-screen bg-slate-950/95 text-slate-100'>
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/books"
              element={
                <ProtectedRoute>
                  <Books />
                </ProtectedRoute>
              }
            />
            <Route
              path="/borrowed-books"
              element={
                <ProtectedRoute>
                  <BorrowedBooks />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-book"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AddBook />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manage-books"
              element={
                <ProtectedRoute requiredRole="admin">
                  <ManageBooks />
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to="/books" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App

import API_URL from "../api";
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [checking, setChecking] = useState(true)

  const navigate = useNavigate()

  useEffect(() => {
    const checkAdminLogin = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/auth/check`,
          {
            method: 'GET',
            credentials: 'include'
          }
        )

        const data = await response.json()
        setIsLoggedIn(response.ok && data.authenticated === true)
      } catch (error) {
        console.error('Login check failed:', error)
        setIsLoggedIn(false)
      } finally {
        setChecking(false)
      }
    }

    checkAdminLogin()
  }, [])

  return (
    <nav className="relative z-50 w-full bg-white shadow-sm">
      <div className="mx-auto flex items-center justify-between px-6 py-5 md:px-12 lg:px-20">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-green-600">
          RA9
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-gray-600 md:flex">
          <Link to="/" className="hover:text-green-600">Home</Link>
          <Link to="/stories" className="hover:text-green-600">Stories</Link>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">

          {!checking && (
            isLoggedIn ? (
              <>
                <span className="hidden text-sm font-semibold text-green-600 sm:inline">
                  Admin Logged In
                </span>

                <button
                  onClick={() => navigate('/admin')}
                  className="rounded-full bg-green-600 px-5 py-2 text-white hover:bg-green-700"
                >
                  Dashboard
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate('/admin/login')}
                className="rounded-full bg-green-600 px-5 py-2 text-white hover:bg-green-700"
              >
                Admin Login
              </button>
            )
          )}

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-gray-800 md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="relative z-50 flex flex-col gap-5 border-t border-gray-100 bg-white px-6 py-5 text-gray-700 md:hidden">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/stories" onClick={() => setMenuOpen(false)}>
            Stories
          </Link>

          {!checking && (
            isLoggedIn ? (
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-green-600"
              >
                Admin Dashboard
              </Link>
            ) : (
              <Link
                to="/admin/login"
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-green-600"
              >
                Admin Login
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar

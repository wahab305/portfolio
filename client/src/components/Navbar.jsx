import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <Link to="/" className="text-2xl font-bold text-indigo-400 hover:text-indigo-300">
        MyPortfolio
      </Link>
      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-indigo-400 transition">Home</Link>
        <Link to="/projects" className="hover:text-indigo-400 transition">Projects</Link>
        <Link to="/contact" className="hover:text-indigo-400 transition">Contact</Link>
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-indigo-300">Hi, {user.name}</span>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Link to="/login" className="hover:text-indigo-400 transition">Login</Link>
            <Link
              to="/signup"
              className="bg-indigo-500 hover:bg-indigo-600 px-4 py-1 rounded transition"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

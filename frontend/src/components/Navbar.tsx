import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">My Paintings</Link>
      <div className="navbar-links">
        <Link to="/" className={pathname === '/' ? 'active' : ''}>Gallery</Link>
        <Link to="/about" className={pathname === '/about' ? 'active' : ''}>About</Link>
        <Link to="/contact" className={pathname === '/contact' ? 'active' : ''}>Contact</Link>
      </div>
    </nav>
  )
}

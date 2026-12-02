import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import navLinks from '../data/navLinks'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <nav className='navbar navbar-expand-lg bg-primary sticky-top' data-bs-theme='dark'>
      <div className='container'>
        <Link className='navbar-brand fw-bold' to='/' onClick={closeMenu}>
          Siesta Spaces
        </Link>
        <button
          className='navbar-toggler'
          type='button'
          aria-label='Toggle navigation'
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className='navbar-toggler-icon'></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className='navbar-nav ms-auto'>
            {navLinks.map((link) => (
              <li className='nav-item' key={link.id}>
                {link.path.includes('#') ? (
                  <Link className='nav-link' to={link.path} onClick={closeMenu}>
                    {link.label}
                  </Link>
                ) : (
                  <NavLink className='nav-link' to={link.path} end onClick={closeMenu}>
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
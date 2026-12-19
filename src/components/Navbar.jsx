import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/custom-hooks', label: 'Custom Hooks' },
  { to: '/use-reducer', label: 'UseReducer' },
  { to: '/comparison', label: 'Comparison' },
  { to: '/projects', label: 'Projects' },
 
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function getLinkClass({ isActive }) {
    return isActive
      ? 'text-forest font-semibold border-b-2 border-terracotta pb-1'
      : 'text-charcoal hover:text-forest transition-colors pb-1 border-b-2 border-transparent'
  }

  return (
    <header className="sticky top-0 z-30 border-b border-beige bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 text-forest"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-forest font-mono text-xs font-bold text-cream">
            HL
          </span>
          <span className="font-serif text-xl font-bold tracking-tight">
            React Hooks Lab
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={getLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-sm border border-beige px-4 py-1.5 text-sm font-medium text-forest md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? 'Close' : 'Open'}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-beige bg-sand px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? 'block font-semibold text-terracotta'
                      : 'block text-charcoal hover:text-forest'
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Navbar

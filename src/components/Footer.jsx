import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="mt-20 border-t border-beige bg-forest text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl font-bold text-cream">React Hooks Lab</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/80">
            A calm, beginner-friendly guide to building Custom Hooks and managing
            state with <code className="rounded bg-cream/10 px-1 py-0.5 text-xs">useReducer()</code>.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-beige/80">
            Lessons
          </p>
          <ul className="mt-3 space-y-2 text-sm text-cream/85">
            <li>
              <Link to="/custom-hooks" className="hover:text-terracotta transition-colors">
                Custom Hooks Guide
              </Link>
            </li>
            <li>
              <Link to="/use-reducer" className="hover:text-terracotta transition-colors">
                useReducer Guide
              </Link>
            </li>
            <li>
              <Link to="/comparison" className="hover:text-terracotta transition-colors">
                Hooks Comparison
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-beige/80">
            Practical Lab
          </p>
          <ul className="mt-3 space-y-2 text-sm text-cream/85">
            <li>
              <Link to="/projects#use-fetch" className="hover:text-terracotta transition-colors">
                useFetch() User Directory
              </Link>
            </li>
            <li>
              <Link to="/projects#counter" className="hover:text-terracotta transition-colors">
                useReducer Counter
              </Link>
            </li>
            <li>
              <Link to="/projects#shopping-cart" className="hover:text-terracotta transition-colors">
                Shopping Cart
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-terracotta transition-colors">
                About This Project
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-4 text-xs text-cream/65 sm:flex-row sm:items-center">
          <p>Built with React, Vite, JavaScript, and Tailwind CSS.</p>
          <p>No Redux. No Context API. No backend required.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

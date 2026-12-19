import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import FetchUsers from '../projects/FetchUsers'
import Counter from '../projects/Counter'
import ShoppingCart from '../projects/ShoppingCart'

function Projects() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [hash])

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <header className="max-w-3xl border-b border-beige pb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
          Hands-On Lab
        </p>
        <h1 className="mt-3 text-4xl font-bold text-forest md:text-5xl">
          Practical Projects
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/90">
          Interact with all three live beginner projects built inside this site.
          Jump straight to any project below.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium">
          <a
            href="#use-fetch"
            className="rounded-sm border border-forest px-3.5 py-2 text-forest transition-colors hover:bg-forest hover:text-cream"
          >
            1. useFetch() Hook
          </a>
          <a
            href="#counter"
            className="rounded-sm border border-forest px-3.5 py-2 text-forest transition-colors hover:bg-forest hover:text-cream"
          >
            2. useReducer Counter
          </a>
          <a
            href="#shopping-cart"
            className="rounded-sm border border-forest px-3.5 py-2 text-forest transition-colors hover:bg-forest hover:text-cream"
          >
            3. Shopping Cart
          </a>
        </div>
      </header>

      <div className="mt-12 space-y-16">
        <section id="use-fetch" className="scroll-mt-24">
          <FetchUsers />
        </section>

        <section id="counter" className="scroll-mt-24">
          <Counter />
        </section>

        <section id="shopping-cart" className="scroll-mt-24">
          <ShoppingCart />
        </section>
      </div>
    </div>
  )
}

export default Projects

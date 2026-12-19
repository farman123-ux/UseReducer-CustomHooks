import { Link } from 'react-router-dom'

const technologies = [
  { name: 'React.js', role: 'UI library using functional components and Hooks' },
  { name: 'Vite', role: 'Fast development server and build tool' },
  { name: 'JavaScript', role: 'Plain ES6+ JavaScript — no TypeScript complexity' },
  { name: 'Tailwind CSS', role: 'Simple utility classes for clean, responsive layouts' },
  { name: 'React Router', role: 'Client-side navigation between learning pages' },
  { name: 'JSONPlaceholder', role: 'Free fake API for practicing fetch() requests' },
]

function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <header className="border-b border-beige pb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
          About This Lab
        </p>
        <h1 className="mt-3 text-4xl font-bold text-forest md:text-5xl">
          Built for beginners who learn by doing.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/90">
          React Hooks Lab is a small, practical learning website created to help
          beginner React developers understand two everyday concepts without
          getting buried in heavy libraries or complicated patterns.
        </p>
      </header>

      <section className="grid gap-10 border-b border-beige py-12 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs text-charcoal/60">01 · REUSABILITY</p>
          <h2 className="mt-2 text-2xl font-bold text-forest">
            Why Custom Hooks are useful
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            In real React apps, different components often need the same logic —
            fetching data from an API, handling loading and error messages, or
            tracking a toggle. Copying that code everywhere creates clutter and
            bugs.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            A Custom Hook lets you write that logic once inside a function like{' '}
            <code className="rounded bg-sand px-1.5 py-0.5 text-xs">useFetch()</code>{' '}
            and reuse it in any component cleanly.
          </p>
        </div>

        <div className="md:border-l md:border-beige md:pl-10">
          <p className="font-mono text-xs text-charcoal/60">02 · PREDICTABILITY</p>
          <h2 className="mt-2 text-2xl font-bold text-forest">
            Why useReducer is useful
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            When state has only one value (like a search box),{' '}
            <code className="rounded bg-sand px-1.5 py-0.5 text-xs">useState()</code>{' '}
            is great. But when an item list like a shopping cart needs adding,
            removing, increasing, and decreasing quantities, spreading update
            logic across many click handlers becomes hard to read.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            <code className="rounded bg-sand px-1.5 py-0.5 text-xs">useReducer()</code>{' '}
            moves every state update into one simple reducer function driven by
            clear action names.
          </p>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-2xl font-bold text-forest">Technologies Used</h2>
        <p className="mt-2 text-sm text-charcoal/80">
          We intentionally avoided Redux, Zustand, Context API, backend servers,
          and localStorage so you can focus 100% on Hooks.
        </p>

        <ul className="mt-6 divide-y divide-beige border-y border-beige">
          {technologies.map((tech) => (
            <li
              key={tech.name}
              className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
            >
              <span className="font-medium text-forest">{tech.name}</span>
              <span className="text-sm text-charcoal/80">{tech.role}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/custom-hooks"
            className="rounded-sm bg-forest px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-moss"
          >
            Start with Custom Hooks
          </Link>
          <Link
            to="/projects"
            className="rounded-sm border border-forest px-5 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
          >
            Open Practical Projects
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About

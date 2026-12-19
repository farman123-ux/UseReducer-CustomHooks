import { Link } from 'react-router-dom'

const customHookTopics = [
  'What are Custom Hooks?',
  'Why do we need them?',
  'Rules of Hooks',
  'Creating your own Hook',
  'Reusing logic between components',
  'Practical useFetch() project',
]

const reducerTopics = [
  'What is useReducer()?',
  'useState() vs useReducer()',
  'The reducer function',
  'How dispatch() works',
  'Actions and state updates',
  'Counter & Shopping Cart projects',
]

const projectPreviews = [
  {
    number: '01',
    title: 'Custom useFetch() Hook',
    tag: 'Custom Hook',
    description:
      'Fetch live users from JSONPlaceholder with loading, error handling, retry, and a second component reusing the same hook.',
    link: '/projects#use-fetch',
  },
  {
    number: '02',
    title: 'useReducer Counter',
    tag: 'useReducer',
    description:
      'Increment, decrement, and reset a count while watching the exact action object dispatched to the reducer function.',
    link: '/projects#counter',
  },
  {
    number: '03',
    title: 'Shopping Cart',
    tag: 'useReducer',
    description:
      'Manage 4 products with ADD_TO_CART, REMOVE_FROM_CART, INCREASE_QUANTITY, and DECREASE_QUANTITY — no Redux needed.',
    link: '/projects#shopping-cart',
  },
]

function Home() {
  return (
    <div>
      <section className="border-b border-beige">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
              Beginner-Friendly React Guide
            </p>
            <h1 className="mt-4 text-4xl font-bold text-forest sm:text-5xl md:text-6xl">
              React Hooks Lab
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/90 sm:text-lg">
              React Hooks let functional components hold state, run effects, and
              share behavior without writing classes. This small lab teaches two
              practical skills through plain English explanations and working code:{' '}
              <strong className="font-semibold text-forest">Custom Hooks</strong>{' '}
              and{' '}
              <strong className="font-semibold text-forest">useReducer()</strong>.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/custom-hooks"
                className="rounded-sm bg-forest px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-moss"
              >
                Explore Custom Hooks
              </Link>
              <Link
                to="/use-reducer"
                className="rounded-sm border border-forest px-6 py-3 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                Explore useReducer
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="border-l-4 border-terracotta bg-sand p-6 md:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-forest/70">
                Quick Distinction
              </p>
              <div className="mt-5 space-y-5 divide-y divide-beige">
                <div className="pb-5">
                  <h2 className="font-serif text-xl font-bold text-forest">
                    Custom Hooks
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                    Reusable JavaScript functions starting with{' '}
                    <code className="rounded bg-cream px-1.5 py-0.5 text-xs">use</code>.
                    They help you share logic like data fetching between components.
                  </p>
                </div>
                <div className="pt-5">
                  <h2 className="font-serif text-xl font-bold text-forest">
                    useReducer()
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                    A built-in React Hook for managing state using a reducer
                    function and <code className="rounded bg-cream px-1.5 py-0.5 text-xs">dispatch(action)</code>.
                    Great when state updates follow clear rules.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
            What You Will Learn
          </p>
          <h2 className="mt-2 text-3xl font-bold text-forest">
            Two focused tracks, zero unnecessary complexity.
          </h2>
        </div>

        <div className="mt-10 grid gap-10 border-t border-beige pt-10 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs text-charcoal/60">TRACK 01</p>
            <h3 className="mt-2 text-2xl font-bold text-forest">
              Custom Hooks
            </h3>
            <p className="mt-2 text-sm text-charcoal/85">
              Stop copying the same <code className="font-mono text-xs">useState</code> and{' '}
              <code className="font-mono text-xs">useEffect</code> code across files.
            </p>
            <ul className="mt-5 space-y-2 border-l-2 border-beige pl-4 text-sm text-charcoal">
              {customHookTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <Link
              to="/custom-hooks"
              className="mt-6 inline-block text-sm font-semibold text-terracotta hover:text-forest transition-colors"
            >
              Read Custom Hooks guide &rarr;
            </Link>
          </div>

          <div className="md:border-l md:border-beige md:pl-10">
            <p className="font-mono text-xs text-charcoal/60">TRACK 02</p>
            <h3 className="mt-2 text-2xl font-bold text-forest">
              useReducer()
            </h3>
            <p className="mt-2 text-sm text-charcoal/85">
              Keep related state updates predictable inside one easy-to-read function.
            </p>
            <ul className="mt-5 space-y-2 border-l-2 border-beige pl-4 text-sm text-charcoal">
              {reducerTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <Link
              to="/use-reducer"
              className="mt-6 inline-block text-sm font-semibold text-terracotta hover:text-forest transition-colors"
            >
              Read useReducer guide &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-beige bg-sand/70">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
                Hands-On Practice
              </p>
              <h2 className="mt-2 text-3xl font-bold text-forest">
                Practical Project Previews
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-sm font-semibold text-forest underline underline-offset-4 hover:text-terracotta"
            >
              Open all live projects
            </Link>
          </div>

          <div className="mt-8 divide-y divide-beige border-t border-b border-beige">
            {projectPreviews.map((project) => (
              <div
                key={project.number}
                className="grid items-center gap-4 py-6 md:grid-cols-12"
              >
                <span className="font-mono text-sm text-terracotta md:col-span-1">
                  {project.number}
                </span>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-xl font-bold text-forest">
                    {project.title}
                  </h3>
                  <span className="mt-1 inline-block font-mono text-[11px] uppercase tracking-wider text-charcoal/65">
                    {project.tag}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-charcoal/85 md:col-span-5">
                  {project.description}
                </p>
                <div className="md:col-span-2 md:text-right">
                  <Link
                    to={project.link}
                    className="inline-block rounded-sm border border-forest px-4 py-1.5 text-xs font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
                  >
                    Try Demo
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-16">
        <div className="flex flex-col items-start justify-between gap-6 border-l-4 border-forest bg-cream px-6 py-8 md:flex-row md:items-center md:px-8">
          <div>
            <h2 className="text-2xl font-bold text-forest">
              Confused about when to use each Hook?
            </h2>
            <p className="mt-2 text-sm text-charcoal/85">
              See a clear side-by-side comparison of{' '}
              <code className="font-mono text-xs">useState()</code>,{' '}
              <code className="font-mono text-xs">useReducer()</code>, and Custom Hooks.
            </p>
          </div>
          <Link
            to="/comparison"
            className="shrink-0 rounded-sm bg-terracotta px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-forest"
          >
            View Comparison
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home

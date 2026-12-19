import { useState } from 'react'
import CodeExample from '../components/CodeExample'
import FetchUsers from '../projects/FetchUsers'

const whatIsCode = `function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return width
}`

const withoutHookCode = `// Users.jsx (repeated logic)
const [users, setUsers] = useState([])
const [loading, setLoading] = useState(true)
useEffect(() => { fetch('/users')... }, [])

// Posts.jsx (same logic copied again!)
const [posts, setPosts] = useState([])
const [loading, setLoading] = useState(true)
useEffect(() => { fetch('/posts')... }, [])`

const withHookCode = `// Clean and reusable in every component
const { data: users, loading } = useFetch('/users')
const { data: posts, loading: postsLoading } = useFetch('/posts')`

const rulesCode = `// Good: starts with "use" and called at the top level
function Profile() {
  const { data } = useFetch('https://jsonplaceholder.typicode.com/users/1')
  return <p>{data?.name}</p>
}

// Bad: never call a hook inside an if statement
function BrokenProfile({ show }) {
  if (show) {
    const { data } = useFetch('/users/1') // Rule violation!
  }
}`

const createHookCode = `import { useState } from 'react'

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue)

  function increment() {
    setCount(count + 1)
  }

  function decrement() {
    setCount(count - 1)
  }

  function reset() {
    setCount(initialValue)
  }

  return { count, increment, decrement, reset }
}

export default useCounter`

const useFetchCode = `import { useState, useEffect } from 'react'

function useFetch(url) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const [doneKey, setDoneKey] = useState('')

  const currentKey = \`\${url}-\${retryCount}\`
  const loading = doneKey !== currentKey

  useEffect(() => {
    let ignore = false

    async function loadData() {
      try {
        const response = await fetch(url)

        if (!response.ok) {
          throw new Error(\`Request failed (\${response.status}). Please try again.\`)
        }

        const result = await response.json()
        if (!ignore) {
          setData(result)
          setError(null)
          setDoneKey(currentKey)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Something went wrong while fetching data.')
          setData(null)
          setDoneKey(currentKey)
        }
      }
    }

    loadData()

    return () => {
      ignore = true
    }
  }, [url, currentKey])

  function refetch() {
    setRetryCount((count) => count + 1)
  }

  return {
    data: loading ? null : data,
    loading,
    error: loading ? null : error,
    refetch,
  }
}

export default useFetch`

const reuseExampleCode = `// Component A
function UsersList() {
  const { data, loading, error, refetch } = useFetch('/users')
  // Renders user names and emails
}

// Component B
function PostsList() {
  const { data, loading, error, refetch } = useFetch('/posts?_limit=4')
  // Renders post titles and bodies
}`

// Small local custom hook to demonstrate topic 4 live
function useSimpleToggle(initial = false) {
  const [isOn, setIsOn] = useState(initial)
  function toggle() {
    setIsOn(!isOn)
  }
  return { isOn, toggle }
}

function CustomHooks() {
  const firstToggle = useSimpleToggle(false)
  const secondToggle = useSimpleToggle(true)

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <header className="max-w-3xl border-b border-beige pb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
          Track 01 · Learning Guide
        </p>
        <h1 className="mt-3 text-4xl font-bold text-forest md:text-5xl">
          Custom Hooks
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/90">
          Learn how to move repeated React logic into clean, reusable functions
          and finish by building a working{' '}
          <code className="rounded bg-sand px-1.5 py-0.5 text-sm">useFetch()</code>{' '}
          Hook with loading, error handling, and retry.
        </p>
      </header>

      {/* Topic 1 */}
      <section className="grid gap-8 border-b border-beige py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-terracotta">01</p>
          <h2 className="mt-1 text-2xl font-bold text-forest">
            What are Custom Hooks?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            A Custom Hook is simply a normal JavaScript function whose name
            starts with <code className="rounded bg-sand px-1 py-0.5 text-xs">use</code>{' '}
            and that calls one or more built-in React Hooks (like{' '}
            <code className="font-mono text-xs">useState</code> or{' '}
            <code className="font-mono text-xs">useEffect</code>).
          </p>
          <ul className="mt-4 space-y-2 border-l-2 border-forest pl-4 text-sm text-charcoal/85">
            <li>It returns data or functions instead of JSX.</li>
            <li>Each component that calls it gets its own separate state.</li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <CodeExample
            filename="useWindowWidth.js"
            title="A simple Custom Hook example"
            code={whatIsCode}
          />
          <p className="mt-3 text-xs text-charcoal/75">
            <strong>Important code:</strong> The function returns{' '}
            <code className="font-mono">width</code> (a number), not HTML. Any
            component can read the live screen width in one line.
          </p>
        </div>
      </section>

      {/* Topic 2 */}
      <section className="border-b border-beige py-12">
        <p className="font-mono text-xs text-terracotta">02</p>
        <h2 className="mt-1 text-2xl font-bold text-forest">
          Why do we need Custom Hooks?
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/90">
          Without Custom Hooks, you end up copy-pasting the same{' '}
          <code className="font-mono text-xs">loading</code>,{' '}
          <code className="font-mono text-xs">error</code>, and{' '}
          <code className="font-mono text-xs">useEffect</code> code into every
          component that needs API data.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-terracotta">
              Without a Custom Hook
            </p>
            <CodeExample code={withoutHookCode} />
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-forest">
              With a Custom Hook
            </p>
            <CodeExample code={withHookCode} />
          </div>
        </div>
        <p className="mt-4 text-xs text-charcoal/75">
          <strong>Important code:</strong> If you later improve how errors are
          handled, you only update one file (<code className="font-mono">useFetch.js</code>)
          instead of editing every component.
        </p>
      </section>

      {/* Topic 3 */}
      <section className="grid gap-8 border-b border-beige py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-terracotta">03</p>
          <h2 className="mt-1 text-2xl font-bold text-forest">
            Rules of Hooks
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            React keeps track of Hooks by the order they run. Always follow these
            three simple rules:
          </p>
          <ol className="mt-4 space-y-3 text-sm text-charcoal/90">
            <li>
              <strong className="text-forest">1. Start the name with “use”.</strong>{' '}
              Example: <code className="font-mono text-xs">useFetch</code>,{' '}
              <code className="font-mono text-xs">useCounter</code>.
            </li>
            <li>
              <strong className="text-forest">2. Call Hooks at the top level.</strong>{' '}
              Never put them inside loops, <code className="font-mono text-xs">if</code>{' '}
              blocks, or nested functions.
            </li>
            <li>
              <strong className="text-forest">
                3. Call Hooks only from React functions.
              </strong>{' '}
              That means functional components or other Custom Hooks.
            </li>
          </ol>
        </div>
        <div className="lg:col-span-7">
          <CodeExample title="Good vs Bad Hook usage" code={rulesCode} />
          <p className="mt-3 text-xs text-charcoal/75">
            <strong>Important code:</strong> Calling{' '}
            <code className="font-mono">useFetch()</code> inside{' '}
            <code className="font-mono">if (show)</code> breaks React&apos;s Hook
            order whenever <code className="font-mono">show</code> changes.
          </p>
        </div>
      </section>

      {/* Topic 4 */}
      <section className="border-b border-beige py-12">
        <p className="font-mono text-xs text-terracotta">04</p>
        <h2 className="mt-1 text-2xl font-bold text-forest">
          Creating your own Hook
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/90">
          Write a regular function starting with{' '}
          <code className="font-mono text-xs">use</code>, place your state and
          helper functions inside it, and return whatever the component needs.
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CodeExample
              filename="useCounter.js"
              title="A beginner-friendly custom counter hook"
              code={createHookCode}
            />
          </div>
          <div className="flex flex-col justify-between gap-4 border-l-4 border-forest bg-sand/70 p-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-forest/70">
                Mini Live Example · useSimpleToggle()
              </p>
              <p className="mt-2 text-sm text-charcoal/90">
                Both buttons below reuse the exact same{' '}
                <code className="font-mono text-xs">useSimpleToggle()</code> hook,
                yet each keeps its own independent state!
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between border border-beige bg-cream px-4 py-3">
                <span className="text-sm font-medium text-forest">
                  Switch A: <strong>{firstToggle.isOn ? 'ON' : 'OFF'}</strong>
                </span>
                <button
                  type="button"
                  onClick={firstToggle.toggle}
                  className="cursor-pointer rounded-sm bg-forest px-3 py-1 text-xs text-cream"
                >
                  Toggle A
                </button>
              </div>
              <div className="flex items-center justify-between border border-beige bg-cream px-4 py-3">
                <span className="text-sm font-medium text-forest">
                  Switch B: <strong>{secondToggle.isOn ? 'ON' : 'OFF'}</strong>
                </span>
                <button
                  type="button"
                  onClick={secondToggle.toggle}
                  className="cursor-pointer rounded-sm bg-terracotta px-3 py-1 text-xs text-cream"
                >
                  Toggle B
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topic 5 */}
      <section className="grid gap-8 border-b border-beige py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-terracotta">05</p>
          <h2 className="mt-1 text-2xl font-bold text-forest">
            Reusing logic between components
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            Custom Hooks share <strong>logic</strong>, not <strong>data</strong>.
            When <code className="font-mono text-xs">UsersList</code> and{' '}
            <code className="font-mono text-xs">PostsList</code> both call{' '}
            <code className="font-mono text-xs">useFetch()</code>, React runs two
            separate instances of <code className="font-mono text-xs">data</code>,{' '}
            <code className="font-mono text-xs">loading</code>, and{' '}
            <code className="font-mono text-xs">error</code>.
          </p>
        </div>
        <div className="lg:col-span-7">
          <CodeExample
            title="Same Hook, two different components"
            code={reuseExampleCode}
          />
          <p className="mt-3 text-xs text-charcoal/75">
            <strong>Important code:</strong> Passing different URLs lets one
            small hook power completely different API views.
          </p>
        </div>
      </section>

      {/* Topics 6 & 7 */}
      <section className="pt-12">
        <p className="font-mono text-xs text-terracotta">06 &amp; 07</p>
        <h2 className="mt-1 text-2xl font-bold text-forest">
          Practical Project: Custom useFetch() Hook with Loading &amp; Error Handling
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-charcoal/90">
          Here is the full code for{' '}
          <code className="rounded bg-sand px-1.5 py-0.5 text-xs">src/hooks/useFetch.js</code>.
          It tracks three simple states — <code className="font-mono text-xs">data</code>,{' '}
          <code className="font-mono text-xs">loading</code>, and{' '}
          <code className="font-mono text-xs">error</code> — plus a{' '}
          <code className="font-mono text-xs">refetch</code> function for Retry buttons.
        </p>

        <div className="mt-6">
          <CodeExample
            filename="src/hooks/useFetch.js"
            title="Complete Custom useFetch() Hook"
            code={useFetchCode}
          />
        </div>

        <ul className="mt-6 grid gap-4 border-y border-beige py-6 text-sm md:grid-cols-3">
          <li>
            <strong className="text-forest">1. Loading state:</strong> Whenever{' '}
            <code className="font-mono text-xs">url</code> or{' '}
            <code className="font-mono text-xs">retryCount</code> changes,{' '}
            <code className="font-mono text-xs">loading</code> automatically becomes{' '}
            <code className="font-mono text-xs">true</code> until the fetch finishes.
          </li>
          <li>
            <strong className="text-forest">2. Error handling:</strong> We check{' '}
            <code className="font-mono text-xs">if (!response.ok)</code> because{' '}
            <code className="font-mono text-xs">fetch()</code> does not throw on
            404 or 500 errors by itself.
          </li>
          <li>
            <strong className="text-forest">3. Cleanup flag:</strong>{' '}
            <code className="font-mono text-xs">ignore = true</code> prevents old
            requests from overwriting newer data if the URL changes quickly.
          </li>
        </ul>

        <div className="mt-10">
          <FetchUsers />
        </div>
      </section>
    </div>
  )
}

export default CustomHooks

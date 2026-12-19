import CodeExample from '../components/CodeExample'

const useStateCode = `const [count, setCount] = useState(0)

// Direct update
setCount(count + 1)`

const useReducerCode = `function reducer(state, action) {
  if (action.type === 'INCREMENT') {
    return { count: state.count + 1 }
  }
  return state
}

const [state, dispatch] = useReducer(reducer, { count: 0 })

// Update by sending an action
dispatch({ type: 'INCREMENT' })`

const customHookCode = `function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((result) => {
        setData(result)
        setLoading(false)
      })
  }, [url])

  return { data, loading }
}`

const comparisonRows = [
  {
    aspect: 'Main Purpose',
    useState: 'Store and update simple state inside one component',
    useReducer: 'Manage state updates through actions and a reducer function',
    customHook: 'Reuse stateful logic across multiple components',
  },
  {
    aspect: 'How You Update / Use It',
    useState: 'Call setState(newValue) directly',
    useReducer: 'Call dispatch({ type: "ACTION" })',
    customHook: 'Call your hook (e.g., useFetch(url)) inside components',
  },
  {
    aspect: 'When To Use It',
    useState: 'Toggles, inputs, single numbers, simple flags',
    useReducer: 'Shopping carts, multi-step forms, related state rules',
    customHook: 'Repeated useState/useEffect logic like fetching or timers',
  },
  {
    aspect: 'Main Advantage',
    useState: 'Short, fast, easiest to write',
    useReducer: 'All state rules live in one predictable place',
    customHook: 'Less duplicate code and cleaner components',
  },
  {
    aspect: 'Is It Built Into React?',
    useState: 'Yes — built-in Hook',
    useReducer: 'Yes — built-in Hook',
    customHook: 'No — you create it yourself using built-in Hooks',
  },
]

function Comparison() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <header className="max-w-3xl border-b border-beige pb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
          Big Picture Comparison
        </p>
        <h1 className="mt-3 text-4xl font-bold text-forest md:text-5xl">
          useState vs useReducer vs Custom Hooks
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/90">
          Beginners often confuse these three because they all involve React
          Hooks. This page makes the role of each one crystal clear.
        </p>
      </header>

      <section className="my-10 border-l-4 border-terracotta bg-forest p-6 text-cream md:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-beige/80">
          Key Takeaway
        </p>
        <p className="mt-2 font-serif text-2xl leading-snug text-cream">
          Custom Hooks are used to <em>reuse logic</em>, while{' '}
          <code className="rounded bg-cream/10 px-1.5 py-0.5 text-xl">useReducer</code>{' '}
          is used to <em>manage state</em> through actions and a reducer.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/80">
          They are not competitors! In fact, you can even put{' '}
          <code className="font-mono text-xs">useReducer()</code> inside a Custom
          Hook when you want to reuse reducer logic in more than one component.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-forest">Side-by-Side Overview</h2>
        <div className="mt-5 overflow-x-auto border border-beige bg-cream">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b-2 border-forest bg-sand text-forest">
              <tr>
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-mono font-semibold">useState()</th>
                <th className="px-4 py-3 font-mono font-semibold">useReducer()</th>
                <th className="px-4 py-3 font-mono font-semibold">Custom Hooks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige">
              {comparisonRows.map((row) => (
                <tr key={row.aspect} className="align-top hover:bg-sand/40">
                  <td className="px-4 py-3.5 font-semibold text-forest">
                    {row.aspect}
                  </td>
                  <td className="px-4 py-3.5 text-charcoal/90">{row.useState}</td>
                  <td className="px-4 py-3.5 text-charcoal/90">{row.useReducer}</td>
                  <td className="px-4 py-3.5 text-charcoal/90">{row.customHook}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-3">
          <h3 className="font-serif text-xl font-bold text-forest">
            useState() Example
          </h3>
          <p className="text-sm text-charcoal/85">
            Best for one simple value that changes directly.
          </p>
          <CodeExample filename="Counter.jsx" code={useStateCode} />
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-serif text-xl font-bold text-forest">
            useReducer() Example
          </h3>
          <p className="text-sm text-charcoal/85">
            Best when state updates happen through named actions.
          </p>
          <CodeExample filename="Counter.jsx" code={useReducerCode} />
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-serif text-xl font-bold text-forest">
            Custom Hook Example
          </h3>
          <p className="text-sm text-charcoal/85">
            Best for sharing logic cleanly between components.
          </p>
          <CodeExample filename="useFetch.js" code={customHookCode} />
        </div>
      </section>

      <section className="mt-16 border-t border-beige pt-10">
        <h2 className="text-2xl font-bold text-forest">Quick Rule of Thumb</h2>
        <ol className="mt-5 space-y-3 text-sm leading-relaxed text-charcoal/90">
          <li>
            <strong className="text-forest">1. Simple value?</strong> Start with{' '}
            <code className="rounded bg-sand px-1.5 py-0.5 text-xs">useState()</code>.
          </li>
          <li>
            <strong className="text-forest">
              2. Multiple related updates (add, remove, update, reset)?
            </strong>{' '}
            Switch to{' '}
            <code className="rounded bg-sand px-1.5 py-0.5 text-xs">useReducer()</code>.
          </li>
          <li>
            <strong className="text-forest">
              3. Need the same Hook logic in two or more components?
            </strong>{' '}
            Move it into a <strong className="text-forest">Custom Hook</strong>.
          </li>
        </ol>
      </section>
    </div>
  )
}

export default Comparison

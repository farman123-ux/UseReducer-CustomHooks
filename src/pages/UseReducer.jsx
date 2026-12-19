import { useState } from 'react'
import CodeExample from '../components/CodeExample'
import Counter from '../projects/Counter'
import ShoppingCart from '../projects/ShoppingCart'

const basicSyntaxCode = `const [state, dispatch] = useReducer(reducer, initialState)`

const vsUseStateCode = `// useState: update logic lives inside event handlers
const [count, setCount] = useState(0)
function handleAdd() { setCount(count + 1) }

// useReducer: update logic lives inside one reducer function
const [state, dispatch] = useReducer(counterReducer, { count: 0 })
function handleAdd() { dispatch({ type: 'INCREMENT' }) }`

const reducerFunctionCode = `function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 }
    case 'DECREMENT':
      return { count: state.count - 1 }
    case 'RESET':
      return { count: 0 }
    default:
      return state
  }
}`

const dispatchCode = `// Sending a simple action
dispatch({ type: 'INCREMENT' })

// Sending an action with extra data (payload)
dispatch({ type: 'ADD_TO_CART', product: item })`

const cartFlowSteps = [
  {
    action: '{ type: "ADD_TO_CART", product: { id: 1, name: "React Handbook", price: 24 } }',
    before: '[]',
    after: '[{ id: 1, name: "React Handbook", price: 24, quantity: 1 }]',
    note: 'Product was not in cart yet, so the reducer adds it with quantity 1.',
  },
  {
    action: '{ type: "INCREASE_QUANTITY", id: 1 }',
    before: '[{ id: 1, ..., quantity: 1 }]',
    after: '[{ id: 1, ..., quantity: 2 }]',
    note: 'Matches item id 1 and creates a new object with quantity + 1.',
  },
  {
    action: '{ type: "DECREASE_QUANTITY", id: 1 }',
    before: '[{ id: 1, ..., quantity: 2 }]',
    after: '[{ id: 1, ..., quantity: 1 }]',
    note: 'Subtracts 1. If quantity reaches 0, filter() removes it cleanly.',
  },
  {
    action: '{ type: "REMOVE_FROM_CART", id: 1 }',
    before: '[{ id: 1, ..., quantity: 1 }]',
    after: '[]',
    note: 'filter() keeps only items whose id does not match action.id.',
  },
]

function UseReducer() {
  const [activeStep, setActiveStep] = useState(0)
  const step = cartFlowSteps[activeStep]

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <header className="max-w-3xl border-b border-beige pb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
          Track 02 · Learning Guide
        </p>
        <h1 className="mt-3 text-4xl font-bold text-forest md:text-5xl">
          useReducer()
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/90">
          Learn how to manage predictable state updates using actions,{' '}
          <code className="rounded bg-sand px-1.5 py-0.5 text-sm">dispatch()</code>,
          and a reducer function — then practice with a Counter and Shopping Cart.
        </p>
      </header>

      {/* Topic 1 */}
      <section className="grid gap-8 border-b border-beige py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-terracotta">01</p>
          <h2 className="mt-1 text-2xl font-bold text-forest">
            What is useReducer()?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            <code className="font-mono text-xs">useReducer()</code> is a built-in
            React Hook that manages state using a single update function called
            a <strong>reducer</strong>. Instead of changing state directly, you
            send an action describing what happened.
          </p>
        </div>
        <div className="lg:col-span-7">
          <CodeExample title="Basic syntax" code={basicSyntaxCode} />
          <ul className="mt-4 grid gap-3 text-xs text-charcoal/85 sm:grid-cols-2">
            <li className="border-l-2 border-forest pl-3">
              <strong>state:</strong> current value stored by React.
            </li>
            <li className="border-l-2 border-terracotta pl-3">
              <strong>dispatch:</strong> function used to send actions.
            </li>
            <li className="border-l-2 border-forest pl-3">
              <strong>reducer:</strong> function that returns the next state.
            </li>
            <li className="border-l-2 border-terracotta pl-3">
              <strong>initialState:</strong> starting value before any action.
            </li>
          </ul>
        </div>
      </section>

      {/* Topic 2 */}
      <section className="border-b border-beige py-12">
        <p className="font-mono text-xs text-terracotta">02</p>
        <h2 className="mt-1 text-2xl font-bold text-forest">
          Difference between useState() and useReducer()
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/90">
          Both store state and re-render your component when state changes. The
          difference is <em>where</em> the update logic lives.
        </p>
        <div className="mt-6">
          <CodeExample title="Direct update vs action-based update" code={vsUseStateCode} />
        </div>
        <p className="mt-4 text-sm text-charcoal/85">
          Use <code className="font-mono text-xs">useState()</code> for simple
          values like an input box. Use{' '}
          <code className="font-mono text-xs">useReducer()</code> when one piece
          of state has several actions (add, remove, update, reset).
        </p>
      </section>

      {/* Topic 3 */}
      <section className="grid gap-8 border-b border-beige py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-terracotta">03</p>
          <h2 className="mt-1 text-2xl font-bold text-forest">
            The Reducer Function
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            A reducer takes two arguments:{' '}
            <code className="font-mono text-xs">(state, action)</code>. It reads{' '}
            <code className="font-mono text-xs">action.type</code> and returns a
            brand-new state value.
          </p>
          <div className="mt-5 space-y-2 border-l-2 border-forest pl-4 text-sm text-charcoal/85">
            <p>
              <strong>Step 1:</strong> Receive the current{' '}
              <code className="font-mono text-xs">state</code> and the{' '}
              <code className="font-mono text-xs">action</code>.
            </p>
            <p>
              <strong>Step 2:</strong> Check{' '}
              <code className="font-mono text-xs">action.type</code> with a{' '}
              <code className="font-mono text-xs">switch</code> statement.
            </p>
            <p>
              <strong>Step 3:</strong> Return a new object/array (never mutate{' '}
              <code className="font-mono text-xs">state</code> directly).
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <CodeExample
            filename="counterReducer.js"
            title="Step-by-step reducer function"
            code={reducerFunctionCode}
          />
        </div>
      </section>

      {/* Topic 4 */}
      <section className="grid gap-8 border-b border-beige py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-terracotta">04</p>
          <h2 className="mt-1 text-2xl font-bold text-forest">
            How dispatch() Works
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
            Calling <code className="font-mono text-xs">dispatch(action)</code>{' '}
            sends a plain JavaScript object to your reducer. React then calls
            your reducer behind the scenes and updates the UI with the returned
            state.
          </p>
        </div>
        <div className="lg:col-span-7">
          <CodeExample title="Calling dispatch()" code={dispatchCode} />
          <p className="mt-3 text-xs text-charcoal/75">
            <strong>Important:</strong> By convention, every action has a{' '}
            <code className="font-mono">type</code> string in uppercase (like{' '}
            <code className="font-mono">&apos;ADD_TO_CART&apos;</code>), plus any
            extra data the reducer needs (like{' '}
            <code className="font-mono">product</code> or{' '}
            <code className="font-mono">id</code>).
          </p>
        </div>
      </section>

      {/* Topic 5 */}
      <section className="border-b border-beige py-12">
        <p className="font-mono text-xs text-terracotta">05</p>
        <h2 className="mt-1 text-2xl font-bold text-forest">
          Actions and State (Step-by-Step Trace)
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/90">
          Click each action below to watch how the shopping cart state changes
          step by step after <code className="font-mono text-xs">dispatch()</code>.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {['1. ADD_TO_CART', '2. INCREASE_QUANTITY', '3. DECREASE_QUANTITY', '4. REMOVE_FROM_CART'].map(
            (label, index) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`cursor-pointer rounded-sm px-3.5 py-2 font-mono text-xs transition-colors ${
                  activeStep === index
                    ? 'bg-forest text-cream'
                    : 'border border-beige bg-cream text-charcoal hover:border-forest'
                }`}
              >
                {label}
              </button>
            )
          )}
        </div>

        <div className="mt-5 grid gap-4 border border-beige bg-sand/60 p-5 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
              State Before
            </p>
            <pre className="mt-2 overflow-x-auto rounded-sm bg-cream p-3 font-mono text-xs text-charcoal">
              {step.before}
            </pre>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
              Action Dispatched
            </p>
            <pre className="mt-2 overflow-x-auto rounded-sm bg-cream p-3 font-mono text-xs text-terracotta">
              {step.action}
            </pre>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              State After
            </p>
            <pre className="mt-2 overflow-x-auto rounded-sm bg-cream p-3 font-mono text-xs text-forest">
              {step.after}
            </pre>
          </div>
          <p className="text-xs text-charcoal/85 md:col-span-3">
            <strong>What happened:</strong> {step.note}
          </p>
        </div>
      </section>

      {/* Topic 6 */}
      <section className="border-b border-beige py-12">
        <p className="font-mono text-xs text-terracotta">06</p>
        <h2 className="mt-1 mb-6 text-2xl font-bold text-forest">
          Practical Counter Project
        </h2>
        <Counter />
      </section>

      {/* Topic 7 */}
      <section className="pt-12">
        <p className="font-mono text-xs text-terracotta">07</p>
        <h2 className="mt-1 mb-6 text-2xl font-bold text-forest">
          Shopping Cart using useReducer
        </h2>
        <ShoppingCart />
      </section>
    </div>
  )
}

export default UseReducer

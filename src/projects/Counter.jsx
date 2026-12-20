import { useReducer } from 'react'

const initialState = { count: 0, lastAction: 'NONE' }

function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1, lastAction: 'INCREMENT' }
    case 'DECREMENT':
      return { count: state.count - 1, lastAction: 'DECREMENT' }
    case 'RESET':
      return { count: 0, lastAction: 'RESET' }
    default:
      return state
  }
}

function Counter() {
  const [state, dispatch] = useReducer(counterReducer, initialState)

  return (
    <div className="border border-beige bg-sand/40 p-6 md:p-8">
      <div className="border-b border-beige pb-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-cotta">
          Live Demo · Project 2
        </p>
        <h3 className="mt-1 font-serif text-2xl font-bold text-forest">
          useReducer Counter
        </h3>
        <p className="mt-1 text-sm text-charcoal/85">
          Every button sends an action object using{' '}
          <code className="rounded bg-beige/70 px-1.5 py-0.5 text-xs">dispatch()</code>.
          The reducer function reads the action and returns a new state.
        </p>
      </div>

      <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col items-center border border-beige bg-cream px-6 py-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-charcoal/60">
            Current Count
          </span>
          <p className="mt-2 font-serif text-6xl font-bold text-forest">
            {state.count}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
           
            <button
              type="button"
              onClick={() => dispatch({ type: 'INCREMENT' })}
              className="cursor-pointer rounded-sm bg-forest px-5 py-2 text-sm font-medium text-cream transition-colors hover:bg-moss"
            >
              Increment
            </button>
             <button
              type="button"
              onClick={() => dispatch({ type: 'DECREMENT' })}
              className="cursor-pointer rounded-sm border border-forest px-5 py-2 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              Decrement
            </button>
            <button
              type="button"
              onClick={() => dispatch({ type: 'RESET' })}
              className="cursor-pointer rounded-sm border border-terracotta px-5 py-2 text-sm font-medium text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border-l-4 border-forest bg-cream p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
              Current State
            </p>
            <pre className="mt-2 font-mono text-sm text-forest">
              {`{ count: ${state.count} }`}
            </pre>
          </div>

          <div className="border-l-4 border-terracotta bg-cream p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
              Last Dispatched Action
            </p>
            <pre className="mt-2 font-mono text-sm text-terracotta">
              {state.lastAction === 'NONE'
                ? 'Click a button to dispatch an action'
                : `{ type: '${state.lastAction}' }`}
            </pre>
          </div>

          <p className="text-xs leading-relaxed text-charcoal/75">
            Notice that the component never writes{' '}
            <code className="font-mono">count = count + 1</code> directly. It only
            describes <em>what happened</em>, and{' '}
            <code className="font-mono">counterReducer</code> decides how state changes.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Counter

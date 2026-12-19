import { useReducer } from 'react'

const products = [
  { id: 1, name: 'React Handbook', price: 24 },
  { id: 2, name: 'Ceramic Coffee Mug', price: 14 },
  { id: 3, name: 'Linen Notebook', price: 18 },
  { id: 4, name: 'Mechanical Pen', price: 12 },
]

const initialCart = []

function cartReducer(cart, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = cart.find((item) => item.id === action.product.id)

      if (existingItem) {
        return cart.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...cart, { ...action.product, quantity: 1 }]
    }

    case 'REMOVE_FROM_CART':
      return cart.filter((item) => item.id !== action.id)

    case 'INCREASE_QUANTITY':
      return cart.map((item) =>
        item.id === action.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

    case 'DECREASE_QUANTITY':
      return cart
        .map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)

    default:
      return cart
  }
}

function ShoppingCart() {
  const [cart, dispatch] = useReducer(cartReducer, initialCart)

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="border border-beige bg-sand/40 p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-beige pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
            Live Demo · Project 3
          </p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-forest">
            Shopping Cart with useReducer
          </h3>
          <p className="mt-1 text-sm text-charcoal/85">
            All cart actions use{' '}
            <code className="rounded bg-beige/70 px-1.5 py-0.5 text-xs">
              useReducer(cartReducer, [])
            </code>{' '}
            — no Context API, Redux, or Zustand.
          </p>
        </div>

        <div className="font-mono text-xs text-forest">
          Items in cart: <strong>{totalItems}</strong>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div>
          <h4 className="font-serif text-lg font-bold text-forest">
            Available Products
          </h4>
          <ul className="mt-4 divide-y divide-beige border border-beige bg-cream">
            {products.map((product) => (
              <li
                key={product.id}
                className="flex items-center justify-between gap-4 px-4 py-4"
              >
                <div>
                  <p className="font-medium text-forest">{product.name}</p>
                  <p className="font-mono text-xs text-charcoal/70">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'ADD_TO_CART', product })}
                  className="cursor-pointer rounded-sm bg-forest px-4 py-1.5 text-xs font-medium text-cream transition-colors hover:bg-terracotta"
                >
                  Add to Cart
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold text-forest">
            Your Cart
          </h4>

          <div className="mt-4 border border-beige bg-cream">
            {cart.length === 0 ? (
              <p className="px-4 py-10 text-center text-sm text-charcoal/65">
                Your cart is empty. Add a product from the left to dispatch{' '}
                <code className="font-mono text-xs">ADD_TO_CART</code>.
              </p>
            ) : (
              <>
                <ul className="divide-y divide-beige">
                  {cart.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-medium text-forest">
                          {item.name}
                        </p>
                        <p className="font-mono text-xs text-charcoal/70">
                          ${item.price.toFixed(2)} × {item.quantity} = $
                          {(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({ type: 'DECREASE_QUANTITY', id: item.id })
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="h-7 w-7 cursor-pointer rounded-sm border border-beige text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-sand"
                        >
                          -
                        </button>
                        <span className="w-6 text-center font-mono text-sm">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({ type: 'INCREASE_QUANTITY', id: item.id })
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="h-7 w-7 cursor-pointer rounded-sm border border-beige text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-sand"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({ type: 'REMOVE_FROM_CART', id: item.id })
                          }
                          className="ml-2 cursor-pointer rounded-sm border border-terracotta/50 px-2.5 py-1 text-xs text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between border-t-2 border-forest bg-sand/70 px-4 py-3.5">
                  <span className="text-sm font-semibold text-forest">
                    Total Price
                  </span>
                  <span className="font-serif text-xl font-bold text-forest">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </>
            )}
          </div>

          <p className="mt-3 font-mono text-[11px] text-charcoal/65">
            Actions: ADD_TO_CART · REMOVE_FROM_CART · INCREASE_QUANTITY ·
            DECREASE_QUANTITY
          </p>
        </div>
      </div>
    </div>
  )
}

export default ShoppingCart

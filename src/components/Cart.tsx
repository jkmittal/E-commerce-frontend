import type { Product } from "../types/Product"

interface Props {
  cart: Product[]
  removeFromCart: (index: number) => void
  clearCart: () => void
}

const Cart = ({ cart, removeFromCart, clearCart }: Props) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <aside className="cart">
      <div className="cart-top">
        <h2>Cart</h2>
        <button className="clear-cart-btn" onClick={clearCart}>
          Clear
        </button>
      </div>

      {cart.length === 0 && <p className="empty-text">No items added yet.</p>}

      <div className="cart-list">
        {cart.map((item, index) => (
          <div key={`${item.id}-${index}`} className="cart-item">
            <div>
              <strong>{item.name}</strong>
              <p>₹{item.price}</p>
            </div>

            <button className="remove-btn" onClick={() => removeFromCart(index)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <h3>Total: ₹{total}</h3>
      </div>
    </aside>
  )
}

export default Cart
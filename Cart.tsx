import type { Product } from "../types/Product"

interface Props {
  cart: Product[]
  checkout: () => void
  checkoutLoading: boolean
}

const Cart = ({ cart, checkout, checkoutLoading }: Props) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <aside className="cart">
      <h2>Cart</h2>

      {cart.length === 0 && <p>No items added</p>}

      {cart.map((item, index) => (
        <div key={`${item._id ?? item.id}-${index}`} className="cart-item">
          <span>{item.name}</span>
          <span>₹{item.price}</span>
        </div>
      ))}

      <hr />
      <h3>Total: ₹{total}</h3>

      <button className="checkout-btn" onClick={checkout} disabled={cart.length === 0 || checkoutLoading}>
        {checkoutLoading ? "Placing Order..." : "Place Order"}
      </button>
    </aside>
  )
}

export default Cart

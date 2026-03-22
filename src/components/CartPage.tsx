import type { Product } from "../types/Product"

interface Props {
  cart: Product[]
  removeFromCart: (index: number) => void
  clearCart: () => void
  onGoHome: () => void
  onProceedPayment: () => void
}

const CartPage = ({
  cart,
  removeFromCart,
  clearCart,
  onGoHome,
  onProceedPayment,
}: Props) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0)
  const delivery = cart.length > 0 ? 99 : 0
  const finalTotal = total + delivery

  return (
    <main className="page-container">
      <section className="page-card">
        <div className="page-top-row">
          <div>
            <h1>Cart Page</h1>
            <p>Review your selected products before payment.</p>
          </div>

          <div className="page-action-group">
            <button className="light-btn" onClick={onGoHome}>
              Back to Home
            </button>
            <button
              className="primary-page-btn"
              onClick={onProceedPayment}
              disabled={cart.length === 0}
            >
              Proceed Payment
            </button>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="empty-page-state">
            <h3>Your cart is empty</h3>
            <p>Add products from the home page to continue.</p>
          </div>
        ) : (
          <>
            <div className="full-cart-list">
              {cart.map((item, index) => (
                <div key={`${item.id}-${index}`} className="full-cart-item">
                  <img src={item.image} alt={item.name} />

                  <div className="full-cart-info">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <span>{item.category}</span>
                  </div>

                  <div className="full-cart-side">
                    <strong>₹{item.price}</strong>
                    <button onClick={() => removeFromCart(index)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-page-summary">
              <div className="summary-line">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="summary-line">
                <span>Delivery</span>
                <span>₹{delivery}</span>
              </div>
              <div className="summary-line total">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>

              <div className="summary-actions">
                <button className="clear-outline-btn" onClick={clearCart}>
                  Clear Cart
                </button>
                <button className="primary-page-btn" onClick={onProceedPayment}>
                  Proceed Payment
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export default CartPage
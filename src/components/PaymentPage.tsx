import { useMemo, useState } from "react"
import type { Product } from "../types/Product"

type PaymentMethod = "card" | "netbanking" | "upi"
type PaymentResult = "success" | "failed" | null

interface Props {
  cart: Product[]
  onBackToCart: () => void
  onPaymentSuccess: () => void
}

const PaymentPage = ({ cart, onBackToCart, onPaymentSuccess }: Props) => {
  const [method, setMethod] = useState<PaymentMethod>("upi")
  const [name, setName] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [expiry, setExpiry] = useState("")
  const [cvv, setCvv] = useState("")
  const [bankName, setBankName] = useState("")
  const [upiId, setUpiId] = useState("")
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState<PaymentResult>(null)
  const [orderId, setOrderId] = useState("")
  const [paymentId, setPaymentId] = useState("")

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price, 0),
    [cart]
  )

  const delivery = cart.length > 0 ? 99 : 0
  const total = subtotal + delivery

  const generateOrderId = () => {
    return `ORD-${Date.now()}`
  }

  const generatePaymentId = () => {
    const random = Math.floor(100000 + Math.random() * 900000)
    return `PAY-${random}`
  }

  const validatePaymentForm = () => {
    if (cart.length === 0) {
      alert("Your cart is empty.")
      return false
    }

    if (!name.trim()) {
      alert("Please enter your full name.")
      return false
    }

    if (method === "card" && (!cardNumber.trim() || !expiry.trim() || !cvv.trim())) {
      alert("Please fill all card details.")
      return false
    }

    if (method === "netbanking" && !bankName.trim()) {
      alert("Please enter bank name.")
      return false
    }

    if (method === "upi" && !upiId.trim()) {
      alert("Please enter your UPI ID.")
      return false
    }

    return true
  }

  const simulatePayment = (paymentOutcome: "success" | "failed") => {
    if (!validatePaymentForm()) return

    setProcessing(true)

    setTimeout(() => {
      setProcessing(false)

      if (paymentOutcome === "success") {
        setOrderId(generateOrderId())
        setPaymentId(generatePaymentId())
        setResult("success")
      } else {
        setResult("failed")
      }
    }, 1200)
  }

  if (result === "success") {
    return (
      <main className="page-container">
        <section className="payment-result-card success">
          <div className="result-icon success-icon">✓</div>
          <span className="result-badge success-badge">Payment Successful</span>
          <h1>Order placed successfully</h1>
          <p>
            This is a dummy frontend payment success screen for your project demo.
          </p>

          <div className="result-details">
            <div className="result-detail-row">
              <span>Order ID</span>
              <strong>{orderId}</strong>
            </div>
            <div className="result-detail-row">
              <span>Payment ID</span>
              <strong>{paymentId}</strong>
            </div>
            <div className="result-detail-row">
              <span>Amount Paid</span>
              <strong>₹{total}</strong>
            </div>
            <div className="result-detail-row">
              <span>Payment Method</span>
              <strong>
                {method === "card"
                  ? "Card"
                  : method === "netbanking"
                  ? "Net Banking"
                  : "UPI"}
              </strong>
            </div>
          </div>

          <div className="result-actions">
            <button className="light-btn" onClick={onBackToCart}>
              Back to Cart
            </button>
            <button className="primary-page-btn" onClick={onPaymentSuccess}>
              Continue Shopping
            </button>
          </div>
        </section>
      </main>
    )
  }

  if (result === "failed") {
    return (
      <main className="page-container">
        <section className="payment-result-card failed">
          <div className="result-icon failed-icon">✕</div>
          <span className="result-badge failed-badge">Payment Failed</span>
          <h1>Transaction could not be completed</h1>
          <p>
            This is a dummy frontend payment failed screen for your project demo.
          </p>

          <div className="result-details">
            <div className="result-detail-row">
              <span>Amount</span>
              <strong>₹{total}</strong>
            </div>
            <div className="result-detail-row">
              <span>Status</span>
              <strong>Failed</strong>
            </div>
            <div className="result-detail-row">
              <span>Reason</span>
              <strong>Demo failure simulation</strong>
            </div>
          </div>

          <div className="result-actions">
            <button className="light-btn" onClick={onBackToCart}>
              Back to Cart
            </button>
            <button className="primary-page-btn" onClick={() => setResult(null)}>
              Retry Payment
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="page-container">
      <section className="payment-layout">
        <div className="payment-form-card">
          <div className="page-top-row">
            <div>
              <h1>Payment Page</h1>
              <p>Select your payment method and complete your order.</p>
            </div>

            <button className="light-btn" onClick={onBackToCart}>
              Back to Cart
            </button>
          </div>

          <form className="payment-form" onSubmit={(e) => e.preventDefault()}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <div className="payment-method-grid">
              <button
                type="button"
                className={method === "card" ? "method-card active" : "method-card"}
                onClick={() => setMethod("card")}
              >
                Card
              </button>
              <button
                type="button"
                className={method === "netbanking" ? "method-card active" : "method-card"}
                onClick={() => setMethod("netbanking")}
              >
                Net Banking
              </button>
              <button
                type="button"
                className={method === "upi" ? "method-card active" : "method-card"}
                onClick={() => setMethod("upi")}
              >
                UPI
              </button>
            </div>

            {method === "card" && (
              <div className="payment-fields">
                <label>Card Number</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                />

                <div className="two-col">
                  <div>
                    <label>Expiry</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                    />
                  </div>

                  <div>
                    <label>CVV</label>
                    <input
                      type="password"
                      placeholder="123"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {method === "netbanking" && (
              <div className="payment-fields">
                <label>Bank Name</label>
                <input
                  type="text"
                  placeholder="Enter bank name"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                />
              </div>
            )}

            {method === "upi" && (
              <div className="payment-fields">
                <label>UPI ID</label>
                <input
                  type="text"
                  placeholder="example@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
              </div>
            )}

            <p className="payment-demo-note">
              Demo mode: use the buttons below to simulate payment success or failure.
            </p>

            <div className="payment-demo-actions">
              <button
                type="button"
                className="primary-page-btn"
                disabled={processing}
                onClick={() => simulatePayment("success")}
              >
                {processing ? "Processing..." : `Simulate Success · ₹${total}`}
              </button>

              <button
                type="button"
                className="failed-demo-btn"
                disabled={processing}
                onClick={() => simulatePayment("failed")}
              >
                {processing ? "Processing..." : "Simulate Failure"}
              </button>
            </div>
          </form>
        </div>

        <div className="payment-summary-card">
          <h2>Order Summary</h2>

          <div className="payment-summary-list">
            {cart.map((item, index) => (
              <div key={`${item.id}-${index}`} className="payment-summary-item">
                <span>{item.name}</span>
                <strong>₹{item.price}</strong>
              </div>
            ))}
          </div>

          <div className="payment-total-box">
            <div className="summary-line">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-line">
              <span>Delivery</span>
              <span>₹{delivery}</span>
            </div>
            <div className="summary-line total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default PaymentPage
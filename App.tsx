import { useEffect, useState } from "react"
import Login from "./auth/Login"
import Cart from "./components/Cart"
import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"
import { API_URL } from "./config/api"
import { useAuth } from "./context/AuthContext"
import type { Product } from "./types/Product"

function App() {
  const { isLoggedIn, token } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [orderMessage, setOrderMessage] = useState("")

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch(`${API_URL}/products`)

        if (!response.ok) {
          throw new Error("Product API failed")
        }

        const data = await response.json()
        setProducts(data)
      } catch (apiError) {
        console.error(apiError)
        setError("Unable to load products. Please start the backend server and seed the database.")
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (!isLoggedIn) {
    return <Login />
  }

  const addToCart = (product: Product) => {
    setCart((currentCart) => [...currentCart, product])
    setOrderMessage("")
  }

  const checkout = async () => {
    if (!token || cart.length === 0) return

    try {
      setCheckoutLoading(true)
      setOrderMessage("")

      const items = cart.map((product) => ({
        productId: product._id,
        quantity: 1
      }))

      const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ items })
      })

      if (!response.ok) {
        throw new Error("Order API failed")
      }

      setCart([])
      setOrderMessage("Order placed successfully and saved in database.")
    } catch (orderError) {
      console.error(orderError)
      setOrderMessage("Order failed. Please check backend and database connection.")
    } finally {
      setCheckoutLoading(false)
    }
  }

  return (
    <>
      <Navbar cartCount={cart.length} />

      <main className="layout">
        <section>
          {loading && <p>Loading products from database...</p>}
          {error && <p className="error">{error}</p>}
          {orderMessage && <p className="success">{orderMessage}</p>}

          <div className="products">
            {products.map((product) => (
              <ProductCard
                key={product._id ?? product.id}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </div>
        </section>

        <Cart cart={cart} checkout={checkout} checkoutLoading={checkoutLoading} />
      </main>
    </>
  )
}

export default App

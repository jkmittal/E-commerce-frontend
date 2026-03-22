import { useEffect, useMemo, useState } from "react"
import { useAuth } from "./context/AuthContext"
import Login from "./auth/Login"
import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"
import Cart from "./components/Cart"
import AdminPanel from "./components/AdminPanel"
import ChatWidget from "./components/ChatWidget"
import CartPage from "./components/CartPage"
import PaymentPage from "./components/PaymentPage"
import { products as initialProducts } from "./data/products"
import type { Product } from "./types/Product"

type PageType = "home" | "cart" | "payment"

function App() {
  const { isLoggedIn, role } = useAuth()

  const [storeProducts, setStoreProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<Product[]>([])
  const [notice, setNotice] = useState(
    "Welcome! Check product availability before ordering."
  )
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [page, setPage] = useState<PageType>("home")

  useEffect(() => {
    const savedProducts = localStorage.getItem("shop-products")
    const savedNotice = localStorage.getItem("shop-notice")
    const savedCart = localStorage.getItem("shop-cart")

    if (savedProducts) {
      setStoreProducts(JSON.parse(savedProducts))
    } else {
      setStoreProducts(initialProducts)
    }

    if (savedNotice) {
      setNotice(savedNotice)
    }

    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    if (storeProducts.length > 0) {
      localStorage.setItem("shop-products", JSON.stringify(storeProducts))
    }
  }, [storeProducts])

  useEffect(() => {
    localStorage.setItem("shop-notice", notice)
  }, [notice])

  useEffect(() => {
    localStorage.setItem("shop-cart", JSON.stringify(cart))
  }, [cart])

  const addToCart = (product: Product) => {
    if (!product.available) return
    setCart((prev) => [...prev, product])
    setPage("cart")
  }

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index))
  }

  const clearCart = () => {
    setCart([])
  }

  const addNewProduct = (product: Omit<Product, "id">) => {
    const newProduct: Product = {
      id: Date.now(),
      ...product,
    }
    setStoreProducts((prev) => [newProduct, ...prev])
  }

  const toggleAvailability = (id: number) => {
    setStoreProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, available: !product.available }
          : product
      )
    )
  }

  const saveNotice = () => {
    localStorage.setItem("shop-notice", notice)
    alert("Store notification updated successfully")
  }

  const categories = useMemo(
    () => ["All", ...new Set(storeProducts.map((product) => product.category))],
    [storeProducts]
  )

  const filteredProducts = useMemo(() => {
    return storeProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        category === "All" || product.category === category

      return matchesSearch && matchesCategory
    })
  }, [storeProducts, search, category])

  if (!isLoggedIn || !role) {
    return <Login />
  }

  if (role === "admin") {
    return (
      <>
        <Navbar cartCount={0} role="admin" />

        <AdminPanel
          products={storeProducts}
          notice={notice}
          setNotice={setNotice}
          onSaveNotice={saveNotice}
          onAddProduct={addNewProduct}
          onToggleAvailability={toggleAvailability}
        />

        <ChatWidget />
      </>
    )
  }

  return (
    <>
      <Navbar
        cartCount={cart.length}
        role="user"
        currentPage={page}
        onHomeClick={() => setPage("home")}
        onCartClick={() => setPage("cart")}
      />

      {page === "home" && (
        <>
          <section className="hero-section">
            <div>
              <span className="tag">User Shopping Panel</span>
              <h1>Discover smart products for your daily lifestyle</h1>
              <p>
                Browse the latest collection, view stock status, and enjoy a
                cleaner e-commerce shopping experience.
              </p>
            </div>

            <div className="hero-boxes">
              <div className="hero-mini-card">
                <strong>{storeProducts.length}</strong>
                <span>Total Products</span>
              </div>
              <div className="hero-mini-card">
                <strong>
                  {storeProducts.filter((item) => item.available).length}
                </strong>
                <span>Available Now</span>
              </div>
              <div className="hero-mini-card">
                <strong>Live</strong>
                <span>Store Updates</span>
              </div>
            </div>
          </section>

          <div className="notice-banner">{notice}</div>

          <section className="shop-controls">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </section>

          <main className="layout">
            <section className="products">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                  />
                ))
              ) : (
                <div className="no-products">
                  <h3>No products found</h3>
                  <p>Try another search or category.</p>
                </div>
              )}
            </section>

            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
            />
          </main>
        </>
      )}

      {page === "cart" && (
        <CartPage
          cart={cart}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
          onGoHome={() => setPage("home")}
          onProceedPayment={() => setPage("payment")}
        />
      )}

      {page === "payment" && (
        <PaymentPage
          cart={cart}
          onBackToCart={() => setPage("cart")}
          onPaymentSuccess={() => {
            clearCart()
            setPage("home")
          }}
        />
      )}

      <ChatWidget />
    </>
  )
}

export default App
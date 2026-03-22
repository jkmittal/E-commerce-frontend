import { useMemo, useState } from "react"
import type { Product } from "../types/Product"

interface Props {
  products: Product[]
  notice: string
  setNotice: (value: string) => void
  onSaveNotice: () => void
  onAddProduct: (product: Omit<Product, "id">) => void
  onToggleAvailability: (id: number) => void
}

const AdminPanel = ({
  products,
  notice,
  setNotice,
  onSaveNotice,
  onAddProduct,
  onToggleAvailability,
}: Props) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
    available: true,
  })

  const stats = useMemo(() => {
    const availableCount = products.filter((item) => item.available).length
    const unavailableCount = products.length - availableCount

    return {
      total: products.length,
      available: availableCount,
      unavailable: unavailableCount,
    }
  }, [products])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !form.name.trim() ||
      !form.price.trim() ||
      !form.category.trim() ||
      !form.description.trim() ||
      !form.image.trim()
    ) {
      return
    }

    onAddProduct({
      name: form.name,
      price: Number(form.price),
      category: form.category,
      description: form.description,
      image: form.image,
      available: form.available,
    })

    setForm({
      name: "",
      price: "",
      category: "",
      description: "",
      image: "",
      available: true,
    })
  }

  return (
    <main className="admin-shell">
      <section className="admin-stats">
        <div className="admin-card">
          <strong>{stats.total}</strong>
          <span>Total Products</span>
        </div>
        <div className="admin-card">
          <strong>{stats.available}</strong>
          <span>Available</span>
        </div>
        <div className="admin-card">
          <strong>{stats.unavailable}</strong>
          <span>Unavailable</span>
        </div>
      </section>

      <section className="admin-grid">
        <div className="panel-card">
          <h3>Add New Product</h3>

          <form className="admin-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Product name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />

            <input
              type="text"
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />

            <input
              type="text"
              placeholder="Image URL"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />

            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.checked })}
              />
              Product Available
            </label>

            <button type="submit">Add Product</button>
          </form>
        </div>

        <div className="panel-card">
          <h3>Store Notification</h3>
          <textarea
            className="notice-box"
            placeholder="Write a notification for users..."
            value={notice}
            onChange={(e) => setNotice(e.target.value)}
          />
          <button className="notice-btn" onClick={onSaveNotice}>
            Save Notification
          </button>
        </div>
      </section>

      <section className="panel-card">
        <h3>Manage Products</h3>

        <div className="admin-product-list">
          {products.map((product) => (
            <div key={product.id} className="admin-product-row">
              <div>
                <strong>{product.name}</strong>
                <p>
                  {product.category} · ₹{product.price}
                </p>
              </div>

              <div className="admin-actions">
                <span className={product.available ? "status-text green" : "status-text red"}>
                  {product.available ? "Available" : "Unavailable"}
                </span>

                <button onClick={() => onToggleAvailability(product.id)}>
                  Mark as {product.available ? "Unavailable" : "Available"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default AdminPanel
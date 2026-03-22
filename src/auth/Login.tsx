import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import type { UserRole } from "../types/Product"

const Login = () => {
  const { login } = useAuth()
  const [role, setRole] = useState<UserRole>("user")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const switchRole = (newRole: UserRole) => {
    setRole(newRole)
    setEmail("")
    setPassword("")
    setError("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const success = login(role, email, password)

    if (!success) {
      setError("Invalid credentials for selected login type")
      return
    }

    setError("")
  }

  return (
    <div className="login-wrapper">
      <div className="login-left">
        <span className="tag">E-Commerce Project</span>
        <h1>ShopLite Pro</h1>
        <p>
          Login as a user to shop products, or login as an admin to manage
          products, stock status, and store notifications.
        </p>

        <div className="info-boxes">
          <div className="info-box">
            <strong>User Side</strong>
            <span>Browse products, add to cart, and view availability.</span>
          </div>
          <div className="info-box">
            <strong>Admin Side</strong>
            <span>Add new products, update stock, and publish notifications.</span>
          </div>
        </div>
      </div>

      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-tabs">
          <button
            type="button"
            className={role === "user" ? "active" : ""}
            onClick={() => switchRole("user")}
          >
            User Login
          </button>

          <button
            type="button"
            className={role === "admin" ? "active" : ""}
            onClick={() => switchRole("admin")}
          >
            Admin Login
          </button>
        </div>

        <h2>{role === "user" ? "Welcome User" : "Welcome Admin"}</h2>
        <p className="subtitle">
          {role === "user"
            ? "Login to continue shopping"
            : "Login to manage the website"}
        </p>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="off"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" className="main-login-btn">
          Login as {role === "user" ? "User" : "Admin"}
        </button>

        <div className="login-footer">
          {role === "user" ? (
            <>
              <span>User demo credentials</span>
              <strong>user@example.com / 123456</strong>
            </>
          ) : (
            <>
              <span>Admin demo credentials</span>
              <strong>admin@example.com / admin123</strong>
            </>
          )}
        </div>
      </form>
    </div>
  )
}

export default Login
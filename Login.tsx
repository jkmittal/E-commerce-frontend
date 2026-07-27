import { useState } from "react"
import { useAuth } from "../context/AuthContext"

const Login = () => {
  const { login } = useAuth()
  const [email, setEmail] = useState("user@example.com")
  const [password, setPassword] = useState("123456")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const success = await login(email, password)
    if (!success) setError("Invalid email/password or backend is not running")

    setLoading(false)
  }

  return (
    <div className="login-wrapper">
      <div className="login-left">
        <h1>ShopLite</h1>
        <p>
          A simple and clean shopping experience.
          Login to continue.
        </p>
      </div>

      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Welcome back</h2>
        <p className="subtitle">Please login to your account</p>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="login-footer">
          <span>Demo credentials from database</span>
          <strong>user@example.com / 123456</strong>
        </div>
      </form>
    </div>
  )
}

export default Login

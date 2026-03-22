import { useAuth } from "../context/AuthContext"
import type { UserRole } from "../types/Product"

type PageType = "home" | "cart" | "payment"

interface Props {
  cartCount: number
  role: UserRole
  currentPage?: PageType
  onHomeClick?: () => void
  onCartClick?: () => void
}

const Navbar = ({
  cartCount,
  role,
  currentPage = "home",
  onHomeClick,
  onCartClick,
}: Props) => {
  const { logout } = useAuth()

  return (
    <header className="navbar">
      <div>
        <p className="nav-small">
          {role === "admin" ? "Admin Dashboard" : "Online Store"}
        </p>
        <h2>ShopLite Pro</h2>
      </div>

      {role === "user" && (
        <div className="nav-center-links">
          <button
            className={currentPage === "home" ? "nav-link-btn active" : "nav-link-btn"}
            onClick={onHomeClick}
          >
            Home
          </button>
        </div>
      )}

      <div className="nav-actions">
        {role === "user" ? (
          <button className="cart-pill" onClick={onCartClick}>
            🛒 {cartCount}
          </button>
        ) : (
          <span className="admin-pill">Admin Mode</span>
        )}

        <button className="nav-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar
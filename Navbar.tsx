


import { useAuth } from "../context/AuthContext"

interface Props {
  cartCount: number
}

const Navbar = ({ cartCount }: Props) => {
  const { logout } = useAuth()

  return (
    <header className="navbar">
      <h2>ShopLite</h2>

      <div className="nav-actions">
        <span>🛒 {cartCount}</span>
        <button className="nav-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar

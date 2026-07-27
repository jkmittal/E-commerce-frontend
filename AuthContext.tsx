import { createContext, useContext, useMemo, useState } from "react"
import { API_URL } from "../config/api"

interface User {
  id: string
  name: string
  email: string
  role: "user" | "admin"
}

interface AuthContextType {
  isLoggedIn: boolean
  token: string | null
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

const storedToken = localStorage.getItem("shoplite_token")
const storedUser = localStorage.getItem("shoplite_user")

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(storedToken)
  const [user, setUser] = useState<User | null>(storedUser ? JSON.parse(storedUser) : null)

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      })

      if (!response.ok) return false

      const data = await response.json()
      setToken(data.token)
      setUser(data.user)
      localStorage.setItem("shoplite_token", data.token)
      localStorage.setItem("shoplite_user", JSON.stringify(data.user))
      return true
    } catch (error) {
      console.error("Login API error", error)
      return false
    }
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem("shoplite_token")
    localStorage.removeItem("shoplite_user")
  }

  const value = useMemo(
    () => ({ isLoggedIn: Boolean(token), token, user, login, logout }),
    [token, user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}

import { createContext, useContext, useEffect, useState } from "react"
import type { UserRole } from "../types/Product"

interface AuthContextType {
  isLoggedIn: boolean
  role: UserRole | null
  login: (role: UserRole, email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [role, setRole] = useState<UserRole | null>(null)

  useEffect(() => {
    const savedRole = localStorage.getItem("role") as UserRole | null
    if (savedRole === "user" || savedRole === "admin") {
      setRole(savedRole)
      setIsLoggedIn(true)
    }
  }, [])

  const login = (selectedRole: UserRole, email: string, password: string) => {
    const validUser =
      selectedRole === "user" &&
      email === "user@example.com" &&
      password === "123456"

    const validAdmin =
      selectedRole === "admin" &&
      email === "admin@example.com" &&
      password === "admin123"

    if (validUser || validAdmin) {
      setIsLoggedIn(true)
      setRole(selectedRole)
      localStorage.setItem("role", selectedRole)
      return true
    }

    return false
  }

  const logout = () => {
    setIsLoggedIn(false)
    setRole(null)
    localStorage.removeItem("role")
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}
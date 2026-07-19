import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('restaurant_user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch { localStorage.removeItem('restaurant_user') }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password })
    const userData = { name: res.data.name, email: res.data.email, token: res.data.token }
    setUser(userData)
    localStorage.setItem('restaurant_user', JSON.stringify(userData))
    return res.data
  }

  const signup = async (name, email, password) => {
    const res = await axios.post('/api/auth/signup', { name, email, password })
    const userData = { name: res.data.name, email: res.data.email, token: res.data.token }
    setUser(userData)
    localStorage.setItem('restaurant_user', JSON.stringify(userData))
    return res.data
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('restaurant_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

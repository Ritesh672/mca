import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedAuth = localStorage.getItem('mca_auth')
    if (storedAuth) {
      setIsLoggedIn(true)
      setUser(JSON.parse(storedAuth))
    }
  }, [])

  const login = (email) => {
    const mockUser = { email, name: 'Ritesh Kumar', role: 'Director' }
    setIsLoggedIn(true)
    setUser(mockUser)
    localStorage.setItem('mca_auth', JSON.stringify(mockUser))
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUser(null)
    localStorage.removeItem('mca_auth')
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

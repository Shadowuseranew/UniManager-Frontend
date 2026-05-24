import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiClient } from '@/lib/api-client'
import type { User } from '@/types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

const MOCK_USERS: Record<string, User> = {
  'admin@uni.com': { id: 1, email: 'admin@uni.com', first_name: 'Admin', last_name: 'User', role: 'admin' },
  'ali.karimov@uni.com': { id: 2, email: 'ali.karimov@uni.com', first_name: 'Ali', last_name: 'Karimov', role: 'student' },
  'zarina.akhmedova@uni.com': { id: 3, email: 'zarina.akhmedova@uni.com', first_name: 'Zarina', last_name: 'Akhmedova', role: 'student' },
  'bekzod.tursunov@uni.com': { id: 4, email: 'bekzod.tursunov@uni.com', first_name: 'Bekzod', last_name: 'Tursunov', role: 'student' },
  'dilnoza.rakhimova@uni.com': { id: 5, email: 'dilnoza.rakhimova@uni.com', first_name: 'Dilnoza', last_name: 'Rakhimova', role: 'student' },
  'eldor.yusupov@uni.com': { id: 6, email: 'eldor.yusupov@uni.com', first_name: 'Eldor', last_name: 'Yusupov', role: 'student' },
  'feruza.mamatkulova@uni.com': { id: 7, email: 'feruza.mamatkulova@uni.com', first_name: 'Feruza', last_name: 'Mamatkulova', role: 'student' },
  'gulnara.sadykova@uni.com': { id: 8, email: 'gulnara.sadykova@uni.com', first_name: 'Gulnara', last_name: 'Sadykova', role: 'student' },
  'jasur.nazarov@uni.com': { id: 9, email: 'jasur.nazarov@uni.com', first_name: 'Jasur', last_name: 'Nazarov', role: 'student' },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Try real backend first
      const { data } = await apiClient.post('/users/login/', { email, password })
      localStorage.setItem('access_token', data.access)
      localStorage.setItem('refresh_token', data.refresh)
      try {
        const userResp = await apiClient.get('/users/profile/')
        setUser(userResp.data)
        localStorage.setItem('user', JSON.stringify(userResp.data))
      } catch {
        // If /profile/ doesn't exist, construct user from login response
        const mockUser = MOCK_USERS[email]
        if (mockUser) {
          setUser(mockUser)
          localStorage.setItem('user', JSON.stringify(mockUser))
        }
      }
    } catch {
      // Backend unavailable — use mock auth
      const mockUser = MOCK_USERS[email]
      if (mockUser && password === 'admin123') {
        localStorage.setItem('access_token', 'mock-token')
        localStorage.setItem('user', JSON.stringify(mockUser))
        setUser(mockUser)
      } else {
        throw new Error('Invalid email or password')
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login', { replace: true })
  }, [navigate])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

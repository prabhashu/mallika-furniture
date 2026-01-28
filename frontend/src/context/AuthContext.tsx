import React, { useEffect, useState, createContext, useContext } from 'react'
import { authAPI } from '../services/api'

interface User {
  email: string
  name?: string
  phone?: string
  isAdmin: boolean
  isMember?: boolean
  membershipExpiry?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isAdmin: boolean
  isMember: boolean
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<boolean>
  adminLogin: (username: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name?: string) => Promise<boolean>
  logout: () => void
  activateMembership: () => Promise<boolean>
  checkMembershipStatus: () => boolean
  updateProfile: (updates: { name?: string; phone?: string; email?: string }) => Promise<boolean>
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// ✅ FIX 1: Use Vite's way to access environment variables
const USE_BACKEND = import.meta.env.VITE_USE_BACKEND === 'true' || true; 
// We added "|| true" to force it to use the backend for now.

// ✅ FIX 2: Demo credentials (Keep this for now, but eventually you will remove it)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'mallika2024',
}
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load user on mount
  useEffect(() => {
    const loadUser = async () => {
      if (USE_BACKEND) {
        // Try to load from backend
        const token = localStorage.getItem('auth-token')
        if (token) {
          try {
            const userData = await authAPI.getProfile()
            setUser(userData)
          } catch (error) {
            console.error('Failed to load user from backend:', error)
            localStorage.removeItem('auth-token')
          }
        }
      } else {
        // Load from localStorage
        const savedUser = localStorage.getItem('mallika-user')
        if (savedUser) {
          try {
            const parsedUser = JSON.parse(savedUser)
            setUser(parsedUser)
          } catch (error) {
            console.error('Failed to parse user data', error)
          }
        }
      }
      setLoading(false)
    }
    loadUser()
  }, [])

  // Save user to localStorage (fallback mode only)
  useEffect(() => {
    if (!USE_BACKEND) {
      if (user) {
        localStorage.setItem('mallika-user', JSON.stringify(user))
      } else {
        localStorage.removeItem('mallika-user')
      }
    }
  }, [user])

  const checkMembershipStatus = (): boolean => {
    if (!user?.isMember) return false
    
    if (user.membershipExpiry) {
      const expiryDate = new Date(user.membershipExpiry)
      const now = new Date()
      if (now > expiryDate) {
        return false
      }
    }
    
    return true
  }

  // Backend version
  const activateMembershipBackend = async (): Promise<boolean> => {
    try {
      const updatedUser = await authAPI.activateMembership()
      setUser(updatedUser)
      return true
    } catch (error) {
      console.error('Membership activation failed:', error)
      setError('Failed to activate membership')
      return false
    }
  }

  // LocalStorage version
  const activateMembershipLocal = async (): Promise<boolean> => {
    if (!user) return false

    await new Promise((resolve) => setTimeout(resolve, 1000))

    const expiryDate = new Date()
    expiryDate.setFullYear(expiryDate.getFullYear() + 1)

    const updatedUser = {
      ...user,
      isMember: true,
      membershipExpiry: expiryDate.toISOString(),
    }

    setUser(updatedUser)

    const users = JSON.parse(localStorage.getItem('mallika-users') || '[]')
    const updatedUsers = users.map((u: any) =>
      u.email === user.email
        ? { ...u, isMember: true, membershipExpiry: expiryDate.toISOString() }
        : u
    )
    localStorage.setItem('mallika-users', JSON.stringify(updatedUsers))

    return true
  }

  const activateMembership = USE_BACKEND ? activateMembershipBackend : activateMembershipLocal

  // Backend version
  const updateProfileBackend = async (updates: any): Promise<boolean> => {
    try {
      const updatedUser = await authAPI.updateProfile(updates)
      setUser(updatedUser)
      return true
    } catch (error) {
      console.error('Profile update failed:', error)
      setError('Failed to update profile')
      return false
    }
  }

  // LocalStorage version
  const updateProfileLocal = async (updates: any): Promise<boolean> => {
    if (!user) return false

    await new Promise((resolve) => setTimeout(resolve, 500))

    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)

    const users = JSON.parse(localStorage.getItem('mallika-users') || '[]')
    const updatedUsers = users.map((u: any) =>
      u.email === user.email ? { ...u, ...updates } : u
    )
    localStorage.setItem('mallika-users', JSON.stringify(updatedUsers))

    return true
  }

  const updateProfile = USE_BACKEND ? updateProfileBackend : updateProfileLocal

  // Backend version
  const changePasswordBackend = async (currentPassword: string, newPassword: string): Promise<boolean> => {
    try {
      await authAPI.changePassword(currentPassword, newPassword)
      return true
    } catch (error) {
      console.error('Password change failed:', error)
      setError('Failed to change password')
      return false
    }
  }

  // LocalStorage version
  const changePasswordLocal = async (currentPassword: string, newPassword: string): Promise<boolean> => {
    if (!user) return false

    await new Promise((resolve) => setTimeout(resolve, 500))

    const users = JSON.parse(localStorage.getItem('mallika-users') || '[]')
    const userIndex = users.findIndex((u: any) => u.email === user.email)

    if (userIndex === -1) return false

    if (users[userIndex].password !== currentPassword) {
      setError('Current password is incorrect')
      return false
    }

    users[userIndex].password = newPassword
    localStorage.setItem('mallika-users', JSON.stringify(users))

    return true
  }

  const changePassword = USE_BACKEND ? changePasswordBackend : changePasswordLocal

  // Backend version
  const loginBackend = async (email: string, password: string): Promise<boolean> => {
    try {
      setError(null)
      const { token, user: userData } = await authAPI.login(email, password)
      localStorage.setItem('auth-token', token)
      setUser(userData)
      return true
    } catch (error: any) {
      console.error('Login failed:', error)
      setError(error.response?.data?.message || 'Login failed')
      return false
    }
  }

  // LocalStorage version
  const loginLocal = async (email: string, password: string): Promise<boolean> => {
    setError(null)
    await new Promise((resolve) => setTimeout(resolve, 500))

    const users = JSON.parse(localStorage.getItem('mallika-users') || '[]')
    const foundUser = users.find((u: any) => u.email === email && u.password === password)

    if (foundUser) {
      setUser({
        email: foundUser.email,
        name: foundUser.name,
        phone: foundUser.phone,
        isAdmin: false,
        isMember: foundUser.isMember || false,
        membershipExpiry: foundUser.membershipExpiry,
      })
      return true
    }

    setError('Invalid email or password')
    return false
  }

  const login = USE_BACKEND ? loginBackend : loginLocal

  // Backend version
  const adminLoginBackend = async (username: string, password: string): Promise<boolean> => {
    try {
      setError(null)
      const { token, user: userData } = await authAPI.adminLogin(username, password)
      localStorage.setItem('auth-token', token)
      setUser(userData)
      return true
    } catch (error: any) {
      console.error('Admin login failed:', error)
      setError(error.response?.data?.message || 'Admin login failed')
      return false
    }
  }

  // LocalStorage version
  const adminLoginLocal = async (username: string, password: string): Promise<boolean> => {
    setError(null)
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setUser({
        email: 'admin@mallikafurniture.lk',
        name: 'Administrator',
        isAdmin: true,
        isMember: true,
      })
      return true
    }

    setError('Invalid admin credentials')
    return false
  }

  const adminLogin = USE_BACKEND ? adminLoginBackend : adminLoginLocal

  // Backend version
  const registerBackend = async (email: string, password: string, name?: string): Promise<boolean> => {
    try {
      setError(null)
      const { token, user: userData } = await authAPI.register(email, password, name)
      localStorage.setItem('auth-token', token)
      setUser(userData)
      return true
    } catch (error: any) {
      console.error('Registration failed:', error)
      setError(error.response?.data?.message || 'Registration failed')
      return false
    }
  }

  // LocalStorage version
  const registerLocal = async (email: string, password: string, name?: string): Promise<boolean> => {
    setError(null)
    await new Promise((resolve) => setTimeout(resolve, 500))

    const users = JSON.parse(localStorage.getItem('mallika-users') || '[]')
    const existingUser = users.find((u: any) => u.email === email)

    if (existingUser) {
      setError('User already exists')
      return false
    }

    users.push({ email, password, name, phone: '', isMember: false })
    localStorage.setItem('mallika-users', JSON.stringify(users))

    setUser({
      email,
      name,
      phone: '',
      isAdmin: false,
      isMember: false,
    })

    return true
  }

  const register = USE_BACKEND ? registerBackend : registerLocal

  const logout = () => {
    localStorage.removeItem('auth-token')
    localStorage.removeItem('mallika-user')
    setUser(null)
    setError(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.isAdmin || false,
        isMember: checkMembershipStatus(),
        loading,
        error,
        login,
        adminLogin,
        register,
        logout,
        activateMembership,
        checkMembershipStatus,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
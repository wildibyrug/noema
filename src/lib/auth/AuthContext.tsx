"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type AuthStatus = 'UNAUTHENTICATED' | 'AUTHENTICATING' | 'AUTHENTICATED' | 'ERROR'
export type AuthProviderType = 'WALLET' | 'GOOGLE'

export interface User {
  id: string
  name: string
  email?: string
  address?: string
  avatar?: string
  provider: AuthProviderType
}

interface AuthContextType {
  user: User | null
  status: AuthStatus
  login: (provider: AuthProviderType) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [status, setStatus] = useState<AuthStatus>('UNAUTHENTICATED')

  // Check for existing session (Simulated)
  useEffect(() => {
    const savedUser = localStorage.getItem('noema_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setStatus('AUTHENTICATED')
    }
  }, [])

  const login = async (provider: AuthProviderType) => {
    setStatus('AUTHENTICATING')
    
    // Simulate API Latency (reduced for faster feel)
    await new Promise(resolve => setTimeout(resolve, 300))

    try {
      let mockUser: User
      if (provider === 'WALLET') {
        mockUser = {
          id: 'usr_001',
          name: '0x71C...4a2',
          address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
          provider: 'WALLET'
        }
      } else {
        mockUser = {
          id: 'usr_002',
          name: 'Investor Alpha',
          email: 'alpha@noema.intel',
          provider: 'GOOGLE'
        }
      }

      setUser(mockUser)
      setStatus('AUTHENTICATED')
      localStorage.setItem('noema_user', JSON.stringify(mockUser))
    } catch (error) {
      console.error("Auth failed", error)
      setStatus('ERROR')
    }
  }

  const logout = () => {
    setUser(null)
    setStatus('UNAUTHENTICATED')
    localStorage.removeItem('noema_user')
  }

  return (
    <AuthContext.Provider value={{ user, status, login, logout }}>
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

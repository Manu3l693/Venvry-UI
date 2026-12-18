import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, setOnAuthFailure, tokens } from '@/api/client'

export type Role = 'buyer' | 'seller' | 'rider' | 'admin'

export type User = {
  id: string
  name: string
  email: string
  role: Role
  emailVerified: boolean
}

// what the backend returns after verify-email, login and refresh
export type Session = { user: User; accessToken: string; refreshToken: string }

type AuthContextType = {
  user: User | null
  isLoading: boolean            // true while the app checks for a saved login on start
  signIn: (session: Session) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // when the app starts: is there a saved login?
  useEffect(() => {
    const restore = async () => {
      try {
        const access = await tokens.getAccess()
        const refresh = await tokens.getRefresh()
        if (!access && !refresh) return

        // the client renews an expired access token by itself
        const { data } = await api.get('/auth/me')
        setUser(data.user)
      } catch {
        await tokens.clear()
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }
    restore()
  }, [])

  // if a session can't be renewed, the client calls this and the user is logged out
  useEffect(() => {
    setOnAuthFailure(() => setUser(null))
    return () => setOnAuthFailure(null)
  }, [])

  const signIn = useCallback(async (session: Session) => {
    await tokens.save(session.accessToken, session.refreshToken)
    setUser(session.user)
  }, [])

  const signOut = useCallback(async () => {
    try {
      const refreshToken = await tokens.getRefresh()
      if (refreshToken) await api.post('/auth/logout', { refreshToken })
    } catch {
      // even if the server can't be reached, log out on this phone
    }
    await tokens.clear()
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, isLoading, signIn, signOut }), [user, isLoading, signIn, signOut])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
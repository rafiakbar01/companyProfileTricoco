import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { api, getToken, setToken } from '../lib/api'

interface User { id: number; name: string; email: string }
interface AuthCtx {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}
const Ctx = createContext<AuthCtx>({ user: null, loading: true, login: async () => {}, logout: async () => {} })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(!!getToken())

  useEffect(() => {
    if (getToken()) {
      api.get<User>('/auth/me').then(setUser).catch(() => setToken(null)).finally(() => setLoading(false))
    }
    const onUnauth = () => setUser(null)
    window.addEventListener('briket:unauthorized', onUnauth)
    return () => window.removeEventListener('briket:unauthorized', onUnauth)
  }, [])

  const login = async (email: string, password: string) => {
    const r = await api.post<{ token: string; user: User }>('/auth/login', { email, password })
    setToken(r.token)
    setUser(r.user)
  }
  const logout = async () => {
    try { await api.post('/auth/logout') } catch { /* token mungkin sudah tidak valid */ }
    setToken(null)
    setUser(null)
  }
  return <Ctx.Provider value={{ user, loading, login, logout }}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)

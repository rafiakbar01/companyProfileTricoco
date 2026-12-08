import { createContext, useContext, type ReactNode } from 'react'
import type { Settings } from '../types'
import { useFetch } from './useFetch'

const empty: Settings = { general: null, company: null, capacity: null, packaging: null, moq: null, export: null, contact: null }
const Ctx = createContext<{ settings: Settings; loading: boolean }>({ settings: empty, loading: true })

export function SiteProvider({ children }: { children: ReactNode }) {
  const { data, loading } = useFetch<Settings>('/public/settings')
  return <Ctx.Provider value={{ settings: data ?? empty, loading }}>{children}</Ctx.Provider>
}

export const useSite = () => useContext(Ctx)

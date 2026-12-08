import { useEffect, useState } from 'react'
import { api } from './api'

const cache = new Map<string, unknown>()

/** GET sederhana dengan cache modul untuk data publik. Path null = tidak fetch. */
export function useFetch<T>(path: string | null, opts: { cache?: boolean } = { cache: true }) {
  const [data, setData] = useState<T | null>(path && opts.cache && cache.has(path) ? (cache.get(path) as T) : null)
  const [loading, setLoading] = useState(!!path && !(opts.cache && cache.has(path)))
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!path) return
    let alive = true
    if (opts.cache && cache.has(path)) {
      setData(cache.get(path) as T)
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    api.get<T>(path)
      .then((d) => {
        if (!alive) return
        if (opts.cache) cache.set(path, d)
        setData(d)
      })
      .catch((e) => alive && setError(e))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path])

  return { data, loading, error }
}

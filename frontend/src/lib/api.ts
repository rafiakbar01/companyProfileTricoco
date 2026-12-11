import { demoRequest } from './demoData'

const API = (import.meta.env.VITE_API_URL as string | undefined) ?? ''
const ASSET = (import.meta.env.VITE_ASSET_URL as string | undefined) ?? ''
const TOKEN_KEY = 'briket_admin_token'

/**
 * Mode demo aktif jika VITE_DEMO_MODE=true, atau saat build produksi (mis. Vercel)
 * tanpa VITE_API_URL yang disetel (kecuali VITE_DEMO_MODE=false).
 */
export const IS_DEMO =
  import.meta.env.VITE_DEMO_MODE === 'true' ||
  (import.meta.env.PROD && !API && import.meta.env.VITE_DEMO_MODE !== 'false')

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (t: string | null) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY))

/** URL lengkap untuk path file hasil unggahan (mis. /storage/uploads/...). */
export const assetUrl = (p?: string | null): string => {
  if (!p) return ''
  return /^(https?:|data:)/.test(p) ? p : ASSET + p
}

export class ApiError extends Error {
  status: number
  errors: Record<string, string[]>
  constructor(status: number, message: string, errors: Record<string, string[]> = {}) {
    super(message)
    this.status = status
    this.errors = errors
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  if (IS_DEMO) return demoRequest<T>(method, path, body)

  const headers: Record<string, string> = { Accept: 'application/json' }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  let payload: BodyInit | undefined
  if (body instanceof FormData) payload = body
  else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }
  const res = await fetch(API + '/api' + path, { method, headers, body: payload })
  if (res.status === 204) return undefined as T
  const json = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401 && token) {
      setToken(null)
      window.dispatchEvent(new Event('briket:unauthorized'))
    }
    throw new ApiError(res.status, json.message || res.statusText, json.errors || {})
  }
  return json as T
}

export const api = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', path, body),
  del: (path: string) => request<void>('DELETE', path),
  /** Unduh file (mis. CSV) dengan header Authorization. */
  async download(path: string, filename: string) {
    if (IS_DEMO) {
      const csv = 'id,name,email,company,country,status\n1,Ahmad Al-Mansoor,ahmad@gulfhookah.example,Gulf Hookah Trading LLC,UAE,new\n'
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      a.click()
      URL.revokeObjectURL(url)
      return
    }
    const token = getToken()
    const res = await fetch(API + '/api' + path, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
    if (!res.ok) throw new ApiError(res.status, 'Gagal mengunduh')
    const url = URL.createObjectURL(await res.blob())
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  },
}

export async function uploadFile(file: File): Promise<string> {
  const fd = new FormData()
  fd.append('file', file)
  const r = await api.post<{ path: string }>('/admin/media', fd)
  return r.path
}

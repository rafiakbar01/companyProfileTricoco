import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { flattenErrors } from './ResourceForm'
import { useAuth } from './auth'

export default function Login() {
  const { user, login } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/admin" replace />

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await login(email, password)
      nav('/admin', { replace: true })
    } catch (err) {
      setError(flattenErrors(err)[0])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#FAF8F5] via-[#F5ECE0] to-[#EFE7DA] p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl border border-stone-200/80 bg-white p-8 shadow-card-hover animate-scale-in"
      >
        <div className="mb-2 text-center">
          <span className="overline inline-block rounded-full bg-gold/10 px-3 py-1 font-bold text-burgundy-700">
            Admin Panel
          </span>
        </div>
        <h1 className="mb-6 text-center font-display text-3xl font-bold text-stone-900">
          Briket Company
        </h1>
        {error && (
          <p className="mb-4 rounded-xl border border-danger/30 bg-danger/5 p-3 text-sm text-danger" role="alert">
            {error}
          </p>
        )}
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">
          Email
        </label>
        <input
          id="email"
          className="admin-input mb-4"
          type="email"
          required
          autoComplete="username"
          placeholder="admin@briket.test"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-stone-700">
          Password
        </label>
        <input
          id="password"
          className="admin-input mb-6"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="btn-primary w-full shadow-md font-bold text-base" disabled={busy}>
          {busy ? 'Memproses…' : 'Masuk ke Dashboard'}
        </button>
      </form>
    </div>
  )
}

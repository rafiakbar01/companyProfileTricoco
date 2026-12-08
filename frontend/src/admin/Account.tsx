import { useState, type FormEvent } from 'react'
import { api } from '../lib/api'
import { flattenErrors } from './ResourceForm'
import { useAuth } from './auth'

export default function Account() {
  const { user } = useAuth()
  const [f, setF] = useState({ current_password: '', password: '', password_confirmation: '' })
  const [msg, setMsg] = useState<{ ok: boolean; text: string[] } | null>(null)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setMsg(null)
    try {
      await api.post('/auth/password', f)
      setMsg({ ok: true, text: ['Password berhasil diubah.'] })
      setF({ current_password: '', password: '', password_confirmation: '' })
    } catch (err) { setMsg({ ok: false, text: flattenErrors(err) }) }
  }
  const input = (name: keyof typeof f, label: string) => (
    <div><label className="admin-label">{label}</label>
      <input className="admin-input" type="password" required value={f[name]} onChange={(e) => setF({ ...f, [name]: e.target.value })} autoComplete={name === 'current_password' ? 'current-password' : 'new-password'} /></div>
  )
  return (
    <form onSubmit={submit} className="max-w-md">
      <h1 className="mb-1 font-display text-2xl font-bold text-burgundy-700">Akun</h1>
      <p className="mb-6 text-sm text-stone-500">{user?.email}</p>
      {msg && <ul className={`mb-4 rounded-lg p-3 text-sm ${msg.ok ? 'bg-green-50 text-green-800' : 'bg-red-50 text-danger'}`}>{msg.text.map((m, i) => <li key={i}>{m}</li>)}</ul>}
      <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-6">
        {input('current_password', 'Password saat ini')}
        {input('password', 'Password baru (min. 8 karakter)')}
        {input('password_confirmation', 'Ulangi password baru')}
        <button className="abtn-primary" type="submit">Ubah password</button>
      </div>
    </form>
  )
}

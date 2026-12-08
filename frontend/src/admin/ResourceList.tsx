/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../lib/api'
import { RESOURCES } from './config'

export default function ResourceList() {
  const { resource = '' } = useParams()
  const cfg = RESOURCES[resource]
  const [rows, setRows] = useState<any[] | null>(null)
  const [q, setQ] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    if (!cfg) return
    setRows(null)
    const t = setTimeout(() => {
      api.get<{ data: any[] }>(`/admin/${resource}?per_page=200${q ? `&q=${encodeURIComponent(q)}` : ''}`)
        .then((r) => setRows(r.data)).catch((e) => setErr(e.message))
    }, q ? 300 : 0)
    return () => clearTimeout(t)
  }, [resource, q, cfg])

  if (!cfg) return <p>Halaman tidak ditemukan.</p>

  async function remove(id: number) {
    if (!window.confirm('Hapus data ini? Tindakan tidak dapat dibatalkan.')) return
    try {
      await api.del(`/admin/${resource}/${id}`)
      setRows((r) => r?.filter((x) => x.id !== id) ?? null)
    } catch (e) { setErr((e as Error).message) }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-burgundy-700">{cfg.title}</h1>
        <div className="flex gap-3">
          {cfg.searchable && <input className="admin-input w-56" type="search" placeholder="Cari…" value={q} onChange={(e) => setQ(e.target.value)} />}
          <Link to={`/admin/${resource}/new`} className="abtn-primary">+ Tambah {cfg.singular}</Link>
        </div>
      </div>
      {err && <p className="mb-4 rounded bg-red-50 p-3 text-sm text-danger">{err}</p>}
      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-burgundy-700 text-xs uppercase tracking-wider text-white">
            <tr>{cfg.columns.map((c, i) => <th key={i} className="px-4 py-3">{c.label}</th>)}<th className="px-4 py-3 text-right">Aksi</th></tr>
          </thead>
          <tbody>
            {rows === null ? <tr><td className="px-4 py-8 text-center text-stone-500" colSpan={cfg.columns.length + 1}>Memuat…</td></tr>
              : rows.length === 0 ? <tr><td className="px-4 py-8 text-center text-stone-500" colSpan={cfg.columns.length + 1}>Belum ada data.</td></tr>
              : rows.map((r) => (
                <tr key={r.id} className="border-t border-stone-100 hover:bg-stone-50">
                  {cfg.columns.map((c, i) => <td key={i} className="px-4 py-3">{c.render(r)}</td>)}
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <Link to={`/admin/${resource}/${r.id}`} className="mr-4 font-medium text-burgundy-700 hover:underline">Edit</Link>
                    <button onClick={() => remove(r.id)} className="font-medium text-danger hover:underline">Hapus</button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

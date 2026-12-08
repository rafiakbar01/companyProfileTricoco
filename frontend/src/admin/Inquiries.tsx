import { useCallback, useEffect, useState } from 'react'
import { api } from '../lib/api'
import { tr } from '../lib/utils'
import type { Inquiry, Paginated } from '../types'
import { Badge } from './config'

const LABEL = { new: 'Baru', processing: 'Diproses', done: 'Selesai' } as const
const TONE = { new: 'gold', processing: 'yellow', done: 'green' } as const

export default function Inquiries() {
  const [list, setList] = useState<Paginated<Inquiry> | null>(null)
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [sel, setSel] = useState<Inquiry | null>(null)
  const [note, setNote] = useState('')

  const load = useCallback(() => {
    const qs = new URLSearchParams({ page: String(page) })
    if (status) qs.set('status', status)
    api.get<Paginated<Inquiry>>(`/admin/inquiries?${qs}`).then(setList)
  }, [page, status])
  useEffect(load, [load])

  const open = (i: Inquiry) => { setSel(i); setNote(i.note ?? '') }
  async function save(patch: Partial<Inquiry>) {
    if (!sel) return
    const upd = await api.put<Inquiry>(`/admin/inquiries/${sel.id}`, patch)
    setSel(upd)
    load()
  }
  async function remove() {
    if (!sel || !window.confirm('Hapus inquiry ini?')) return
    await api.del(`/admin/inquiries/${sel.id}`)
    setSel(null)
    load()
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-burgundy-700">Inquiry</h1>
        <div className="flex gap-3">
          <select className="admin-input w-40" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }}>
            <option value="">Semua status</option>
            {Object.entries(LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button className="abtn-outline" onClick={() => api.download('/admin/inquiries/export', 'inquiries.csv')}>Ekspor CSV</button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white lg:col-span-3">
          <table className="w-full text-left text-sm">
            <thead className="bg-burgundy-700 text-xs uppercase tracking-wider text-white">
              <tr><th className="px-4 py-3">Tanggal</th><th className="px-4 py-3">Pengirim</th><th className="px-4 py-3">Produk</th><th className="px-4 py-3">Status</th></tr>
            </thead>
            <tbody>
              {!list ? <tr><td colSpan={4} className="px-4 py-8 text-center text-stone-500">Memuat…</td></tr>
                : list.data.length === 0 ? <tr><td colSpan={4} className="px-4 py-8 text-center text-stone-500">Belum ada inquiry.</td></tr>
                : list.data.map((i) => (
                  <tr key={i.id} onClick={() => open(i)} className={`cursor-pointer border-t border-stone-100 hover:bg-stone-50 ${sel?.id === i.id ? 'bg-amber-50' : ''}`}>
                    <td className="whitespace-nowrap px-4 py-3">{i.created_at.slice(0, 10)}</td>
                    <td className="px-4 py-3"><div className="font-medium">{i.name}</div><div className="text-xs text-stone-500">{i.company || i.email}</div></td>
                    <td className="px-4 py-3">{i.product ? tr(i.product.name, 'id') : '–'}</td>
                    <td className="px-4 py-3"><Badge tone={TONE[i.status]}>{LABEL[i.status]}</Badge></td>
                  </tr>
                ))}
            </tbody>
          </table>
          {list && list.last_page > 1 && (
            <div className="flex items-center justify-center gap-4 border-t border-stone-100 p-3 text-sm">
              <button className="abtn-outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>←</button>
              <span>{list.current_page} / {list.last_page}</span>
              <button className="abtn-outline" disabled={page >= list.last_page} onClick={() => setPage(page + 1)}>→</button>
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          {sel ? (
            <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 text-sm">
              <div>
                <h2 className="text-lg font-semibold">{sel.name}</h2>
                <p className="text-stone-500">{sel.company}</p>
              </div>
              <dl className="grid grid-cols-3 gap-y-1">
                <dt className="text-stone-500">Email</dt><dd className="col-span-2"><a className="text-burgundy-700 underline" href={`mailto:${sel.email}`}>{sel.email}</a></dd>
                <dt className="text-stone-500">Telepon</dt><dd className="col-span-2">{sel.phone || '–'}</dd>
                <dt className="text-stone-500">Negara</dt><dd className="col-span-2">{sel.country || '–'}</dd>
                <dt className="text-stone-500">Produk</dt><dd className="col-span-2">{sel.product ? tr(sel.product.name, 'id') : '–'}</dd>
                <dt className="text-stone-500">Jumlah</dt><dd className="col-span-2">{sel.quantity || '–'}</dd>
              </dl>
              <p className="whitespace-pre-wrap rounded-lg bg-stone-50 p-3">{sel.message}</p>
              <div>
                <label className="admin-label">Status</label>
                <select className="admin-input" value={sel.status} onChange={(e) => save({ status: e.target.value as Inquiry['status'] })}>
                  {Object.entries(LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="admin-label">Catatan internal</label>
                <textarea className="admin-input" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
                <button className="abtn-primary mt-2" onClick={() => save({ note })}>Simpan catatan</button>
              </div>
              <button className="text-danger hover:underline" onClick={remove}>Hapus inquiry</button>
            </div>
          ) : <p className="rounded-xl border border-dashed border-stone-300 p-8 text-center text-stone-500">Pilih inquiry untuk melihat detail.</p>}
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { useFetch } from '../lib/useFetch'
import { tr } from '../lib/utils'
import type { Inquiry } from '../types'

interface Stats {
  products: number; products_published: number; posts: number; albums: number
  inquiries_total: number; inquiries_new: number; inquiries_30d: number; recent_inquiries: Inquiry[]
}

export default function Dashboard() {
  const { data, error } = useFetch<Stats>('/admin/dashboard', { cache: false })
  if (error) return <p className="text-danger">{error.message}</p>
  if (!data) return <p className="text-stone-500">Memuat…</p>

  const cards = [
    { label: 'Inquiry baru', value: data.inquiries_new, to: '/admin/inquiries', accent: true },
    { label: 'Inquiry 30 hari terakhir', value: data.inquiries_30d, to: '/admin/inquiries' },
    { label: 'Produk (published)', value: `${data.products_published}/${data.products}`, to: '/admin/products' },
    { label: 'Artikel', value: data.posts, to: '/admin/posts' },
    { label: 'Album galeri', value: data.albums, to: '/admin/albums' },
  ]

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-burgundy-700">Dashboard</h1>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className={`rounded-xl border p-5 transition hover:shadow-md ${c.accent ? 'border-gold bg-amber-50' : 'border-stone-200 bg-white'}`}>
            <p className="text-sm text-stone-500">{c.label}</p>
            <p className="mt-1 font-display text-3xl font-bold text-burgundy-700">{c.value}</p>
          </Link>
        ))}
      </div>
      <div className="rounded-xl border border-stone-200 bg-white">
        <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
          <h2 className="font-semibold">Inquiry terbaru</h2>
          <Link to="/admin/inquiries" className="text-sm text-burgundy-700 hover:underline">Lihat semua</Link>
        </div>
        {data.recent_inquiries.length === 0 ? <p className="p-6 text-center text-stone-500">Belum ada inquiry.</p> : (
          <ul className="divide-y divide-stone-100">
            {data.recent_inquiries.map((i) => (
              <li key={i.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <span><span className="font-medium">{i.name}</span> <span className="text-stone-500">· {i.product ? tr(i.product.name, 'id') : 'Umum'}</span></span>
                <span className="text-stone-500">{i.created_at.slice(0, 10)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

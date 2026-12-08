import { useState } from 'react'
import { Navigate, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from './auth'

const nav: { title?: string; items: [string, string][] }[] = [
  { items: [['/admin', 'Dashboard']] },
  { title: 'Company', items: [['/admin/settings/company', 'Company Profile'], ['/admin/settings/capacity', 'Production Capacity'], ['/admin/settings/moq', 'MOQ'], ['/admin/settings/export', 'Export Capability'], ['/admin/destinations', 'Tujuan Ekspor']] },
  { title: 'Katalog', items: [['/admin/products', 'Produk'], ['/admin/categories', 'Kategori Produk'], ['/admin/packagings', 'Kemasan'], ['/admin/settings/packaging', 'Teks Kemasan'], ['/admin/certifications', 'Sertifikasi']] },
  { title: 'Konten', items: [['/admin/banners', 'Banner / Hero'], ['/admin/posts', 'Blog / News'], ['/admin/post-categories', 'Kategori Blog'], ['/admin/albums', 'Galeri']] },
  { title: 'Lainnya', items: [['/admin/inquiries', 'Inquiry'], ['/admin/settings/contact', 'Kontak'], ['/admin/settings/general', 'Pengaturan Umum'], ['/admin/account', 'Akun']] },
]

export default function AdminLayout() {
  const { user, loading, logout } = useAuth()
  const [open, setOpen] = useState(false)

  if (loading) return <div className="p-10 text-stone-500">Memuat…</div>
  if (!user) return <Navigate to="/admin/login" replace />

  const sidebar = (
    <nav className="flex h-full flex-col overflow-y-auto bg-stone-900 border-r border-stone-800 px-3 py-5 shadow-lg" aria-label="Admin">
      <div className="mb-6 px-3"><p className="font-display text-xl font-bold text-gold-700">Tricoco</p><p className="text-xs text-stone-400">Admin Panel</p></div>
      {nav.map((g, i) => (
        <div key={i} className="mb-4">
          {g.title && <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-widest text-stone-500">{g.title}</p>}
          {g.items.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/admin'} onClick={() => setOpen(false)}
              className={({ isActive }) => `block rounded-lg border-l-[3px] px-3 py-2 text-sm transition ${isActive ? 'border-gold-700 bg-stone-800 text-white font-semibold' : 'border-transparent text-stone-400 hover:bg-stone-800/60 hover:text-white'}`}>
              {label}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-stone-900">
      <aside className="fixed inset-y-0 left-0 hidden w-64 lg:block">{sidebar}</aside>
      {open && <div className="fixed inset-0 z-40 lg:hidden"><div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} /><div className="absolute inset-y-0 left-0 w-64">{sidebar}</div></div>}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-stone-200 bg-white px-4">
          <button className="h-10 w-10 text-xl lg:hidden" aria-label="Menu" onClick={() => setOpen(true)}>☰</button>
          <a href="/" target="_blank" rel="noreferrer" className="text-sm text-burgundy-700 hover:underline">Lihat website ↗</a>
          <div className="flex items-center gap-3 text-sm"><span className="hidden text-stone-500 sm:inline">{user.email}</span><button onClick={logout} className="abtn-outline h-8">Keluar</button></div>
        </header>
        <main className="p-4 sm:p-8"><Outlet /></main>
      </div>
    </div>
  )
}

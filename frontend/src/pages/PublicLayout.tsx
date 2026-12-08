import { useEffect } from 'react'
import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import { LangProvider } from '../lib/i18n'
import { useSite } from '../lib/site'
import { buildWaUrl } from '../lib/utils'
import type { Lang } from '../types'

function FloatingQuickContact({ lang }: { lang: Lang }) {
  const { settings } = useSite()
  const wa = settings.contact?.whatsapp
  if (!wa) return null

  const siteName = settings.general?.site_name || 'Tricoco'
  const message =
    lang === 'id'
      ? `Halo ${siteName}, saya tertarik dengan produk Anda dan ingin menanyakan informasi pemesanan / ekspor.`
      : `Hello ${siteName} team, I am interested in your products and would like to request an export quotation / more information.`

  const href = buildWaUrl(wa, message)

  return (
    <aside
      aria-label="Quick contact"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 animate-fade-in sm:bottom-6 sm:right-6"
    >
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_rgba(28,26,23,0.22)] transition-transform duration-300 hover:scale-105 active:scale-95 sm:h-12 sm:w-12"
        aria-label="Chat WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current sm:h-6 sm:w-6" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zM8.53 7.33c-.15 0-.39.06-.6.28-.2.23-.77.75-.77 1.83 0 1.07.78 2.11.89 2.26.11.15 1.54 2.35 3.73 3.3.52.23.93.36 1.25.46.52.17 1 .14 1.38.09.42-.06 1.3-.53 1.48-1.04.18-.51.18-.95.13-1.04-.06-.09-.21-.15-.44-.26s-1.3-.64-1.5-.72c-.2-.07-.35-.11-.5.11-.15.23-.58.72-.71.87-.13.15-.26.17-.48.06-.23-.11-.96-.35-1.83-1.13-.68-.6-1.13-1.35-1.27-1.58-.13-.23-.01-.35.1-.46.1-.11.23-.26.34-.39.11-.13.15-.23.23-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.22-.69-1.66-.18-.44-.37-.38-.5-.38z" />
        </svg>
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-xl bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:block">
          Chat WhatsApp
        </span>
      </a>
    </aside>
  )
}

export default function PublicLayout() {
  const { lang } = useParams()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  useEffect(() => {
    if (lang === 'id' || lang === 'en') document.documentElement.lang = lang
  }, [lang])

  if (lang !== 'id' && lang !== 'en') return <Navigate to="/en" replace />

  return (
    <LangProvider lang={lang as Lang}>
      <div className="flex min-h-screen flex-col bg-ink text-ivory transition-colors">
        <Navbar />
        <main key={pathname} className="flex-1 animate-fade-in">
          <Outlet />
        </main>
        <Footer />
        <FloatingQuickContact lang={lang as Lang} />
      </div>
    </LangProvider>
  )
}

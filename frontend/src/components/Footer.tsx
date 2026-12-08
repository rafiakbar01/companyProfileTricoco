import { Link } from 'react-router-dom'
import { useLang, type StrKey } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { buildWaUrl, tr } from '../lib/utils'
import type { Category } from '../types'
import { Brand } from './Navbar'

const links: [string, StrKey][] = [
  ['/about', 'nav.about'],
  ['/products', 'nav.products'],
  ['/capacity', 'nav.capacity'],
  ['/export', 'nav.export'],
  ['/blog', 'nav.blog'],
  ['/contact', 'nav.contact'],
]

const heading = 'font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/40'

export default function Footer() {
  const { lang, t, to } = useLang()
  const { settings } = useSite()
  const { data: cats } = useFetch<Category[]>('/public/categories')
  const c = settings.contact
  const siteName = settings.general?.site_name || 'Tricoco'
  const waMsg =
    lang === 'id'
      ? `Halo ${siteName}, saya tertarik untuk bekerja sama dan ingin meminta informasi ekspor.`
      : `Hello ${siteName} team, I am interested in doing business and would like to request export information.`
  const waUrl = buildWaUrl(c?.whatsapp, waMsg)

  return (
    <footer className="overflow-hidden border-t border-white/10 bg-[#111111]">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <Brand tone="dark" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
            {tr(settings.general?.tagline, lang)}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {c?.whatsapp && (
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:text-burntOrange"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zM8.53 7.33c-.15 0-.39.06-.6.28-.2.23-.77.75-.77 1.83 0 1.07.78 2.11.89 2.26.11.15 1.54 2.35 3.73 3.3.52.23.93.36 1.25.46.52.17 1 .14 1.38.09.42-.06 1.3-.53 1.48-1.04.18-.51.18-.95.13-1.04-.06-.09-.21-.15-.44-.26s-1.3-.64-1.5-.72c-.2-.07-.35-.11-.5.11-.15.23-.58.72-.71.87-.13.15-.26.17-.48.06-.23-.11-.96-.35-1.83-1.13-.68-.6-1.13-1.35-1.27-1.58-.13-.23-.01-.35.1-.46.1-.11.23-.26.34-.39.11-.13.15-.23.23-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.22-.69-1.66-.18-.44-.37-.38-.5-.38z" />
                </svg>
                WhatsApp
              </a>
            )}
            <Link
              to={to('/contact')}
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-burntOrange transition-colors hover:text-white"
            >
              {t('cta.quote')} →
            </Link>
          </div>
        </div>

        <div className="md:col-span-2 md:col-start-6">
          <h4 className={`${heading} mb-5`}>{t('footer.links')}</h4>
          <ul className="space-y-3 text-sm">
            {links.map(([p, k]) => (
              <li key={p}>
                <Link to={to(p)} className="text-white/55 transition-colors hover:text-white">
                  {t(k)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className={`${heading} mb-5`}>{t('footer.products')}</h4>
          <ul className="space-y-3 text-sm">
            {cats?.map((cat) => (
              <li key={cat.id}>
                <Link to={to(`/products?category=${cat.slug}`)} className="text-white/55 transition-colors hover:text-white">
                  {tr(cat.name, lang)}
                </Link>
              </li>
            ))}
            <li>
              <Link to={to('/specifications')} className="text-white/55 transition-colors hover:text-white">
                {t('nav.specs')}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className={`${heading} mb-5`}>{t('footer.contact')}</h4>
          <ul className="space-y-4 text-sm">
            {c?.address && <li className="max-w-xs leading-relaxed text-white/55">{tr(c.address, lang)}</li>}
            {c?.email && (
              <li>
                <a href={`mailto:${c.email}`} className="text-white/80 transition-colors hover:text-gold-300">
                  {c.email}
                </a>
              </li>
            )}
            {c?.phone && <li className="font-mono text-[13px] text-white/55">{c.phone}</li>}
          </ul>
        </div>
      </div>

      <div className="container-x">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {siteName}. {t('footer.rights')}
          </span>
          <span>Indonesia · Export Division</span>
        </div>
      </div>

      <div aria-hidden="true" className="container-x select-none pb-2">
        <span className="block truncate font-display text-[16vw] font-bold leading-[0.78] tracking-[-0.04em] text-white/[0.06]">
          {siteName}
        </span>
      </div>
    </footer>
  )
}

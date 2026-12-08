import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLang, type StrKey } from '../lib/i18n'
import { useSite } from '../lib/site'
import { assetUrl } from '../lib/api'

/* ====== WARNA BUBBLE (Ink Black, Cream, Burnt Orange) ====== */
const bubble = {
  bg: 'rgba(17,17,17,0.92)',        // Ink Black glassmorphism
  border: 'rgba(217,84,30,0.30)',   // Burnt Orange garis tepi
  text: 'rgba(243,238,227,0.82)',   // Cream warna teks menu
  hover: '#F3EEE3',                 // Cream terang saat hover
  accent: '#D9541E',                // Burnt Orange menu aktif / ID-EN aktif
  shadow: '0 16px 40px -12px rgba(17,17,17,0.45)',
}
/* ============================================================ */

const main: [string, StrKey][] = [
  ['/about', 'nav.about'], ['/products', 'nav.products'], ['/capacity', 'nav.capacity'],
  ['/export', 'nav.export'], ['/blog', 'nav.blog'], ['/gallery', 'nav.gallery'], ['/contact', 'nav.contact'],
]
const more: [string, StrKey][] = [['/specifications', 'nav.specs'], ['/packaging', 'nav.packaging'], ['/moq', 'nav.moq']]

export function Brand({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const { settings } = useSite()
  const { to } = useLang()
  const logo = settings.general?.logo
  const dark = tone === 'dark'
  return (
    <Link to={to('/')} className={`group flex items-center gap-3 ${className}`}>
      {logo ? (
        <img
          src={assetUrl(logo)}
          alt={settings.general?.site_name || 'Tricoco'}
          onError={(e) => {
            if (!e.currentTarget.dataset.fallback) {
              e.currentTarget.dataset.fallback = '1'
              e.currentTarget.src = '/tricoco-logo.png'
            }
          }}
          className={`h-10 sm:h-11 w-auto max-w-[180px] object-contain transition-transform duration-200 group-hover:scale-[1.02] ${
            dark ? 'brightness-125 contrast-125' : ''
          }`}
        />
      ) : (
        <>
          <span
            className={`flex h-9 w-9 items-center justify-center border transition-colors ${
              dark
                ? 'border-gold/50 text-gold-300 group-hover:border-gold group-hover:bg-gold group-hover:text-white'
                : 'border-gold/50 text-gold-700 group-hover:border-gold group-hover:bg-gold group-hover:text-white'
            }`}
          >
            <svg viewBox="0 0 64 64" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="M32 6 54 19v26L32 58 10 45V19z" /><path d="M32 20 43 26v12l-11 6-11-6V26z" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className={`font-display text-[17px] font-semibold tracking-[-0.01em] ${dark ? 'text-white' : 'text-ivory'}`}>
              {settings.general?.site_name || 'Tricoco'}
            </span>
            <span
              className={`mt-1 hidden font-mono text-[9px] uppercase tracking-[0.22em] sm:block ${
                dark ? 'text-white/50' : 'text-ivory-muted'
              }`}
            >
              Coconut Products Export
            </span>
          </span>
        </>
      )}
    </Link>
  )
}

export default function Navbar() {
  const { lang, t, to } = useLang()
  const loc = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const other = lang === 'id' ? 'en' : 'id'
  const switchTo = loc.pathname.replace(/^\/(id|en)/, `/${other}`) + loc.search

  const link = ({ isActive }: { isActive: boolean }) =>
    `relative whitespace-nowrap py-2 text-[13px] font-medium tracking-wide transition-colors ${
      scrolled
        ? isActive
          ? 'text-[color:var(--nb-accent)]'
          : 'text-[color:var(--nb-text)] hover:text-[color:var(--nb-hover)]'
        : isActive
          ? 'text-gold-700'
          : 'text-ivory/75 hover:text-ivory'
    }`
  const activeBar = `after:absolute after:-bottom-[1px] after:left-0 after:h-px after:w-full ${
    scrolled ? 'after:bg-[color:var(--nb-accent)]' : 'after:bg-gold-700'
  }`

  const cssVars = {
    '--nb-text': bubble.text,
    '--nb-hover': bubble.hover,
    '--nb-accent': bubble.accent,
  } as React.CSSProperties

  return (
    // wrapper tetap menyisakan ruang 68px supaya konten tidak loncat
    <header className="sticky top-0 z-50 h-[68px]" style={cssVars}>
      <div
        className="absolute inset-x-0 top-0 mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          maxWidth: scrolled ? 1080 : 2000,
          marginTop: scrolled ? 12 : 0,
          paddingInline: scrolled ? 12 : 0,
        }}
      >
        {/* BAR / BUBBLE */}
        <nav
          className={`border backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? 'rounded-full' : 'rounded-none border-x-0 border-t-0 border-line bg-ink/80'
          }`}
          style={
            scrolled
              ? { background: bubble.bg, borderColor: bubble.border, boxShadow: bubble.shadow }
              : undefined
          }
        >
          <div
            className={`flex items-center justify-between gap-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled ? 'h-14 px-5 lg:px-7' : 'container-x h-[68px]'
            }`}
          >
            <Brand tone={scrolled ? 'dark' : 'light'} />

            <div className="hidden items-center gap-7 lg:flex">
              {main.slice(0, 3).map(([p, k]) => (
                <NavLink key={p} to={to(p)} className={({ isActive }) => `${link({ isActive })} ${isActive ? activeBar : ''}`}>
                  {t(k)}
                </NavLink>
              ))}
              <div className="group relative">
                <button
                  className={`flex items-center gap-1.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                    scrolled
                      ? 'text-[color:var(--nb-text)] hover:text-[color:var(--nb-hover)]'
                      : 'text-ivory/75 hover:text-ivory'
                  }`}
                >
                  {t('nav.more')}
                  <span className="font-mono text-[9px] transition-transform duration-200 group-hover:rotate-180">▼</span>
                </button>
                <div className="invisible absolute left-1/2 top-full w-56 -translate-x-1/2 translate-y-1 border border-line bg-surface-2 p-1.5 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {more.map(([p, k]) => (
                    <Link
                      key={p}
                      to={to(p)}
                      className="block px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ivory-muted transition-colors hover:bg-surface-3 hover:text-gold-700"
                    >
                      {t(k)}
                    </Link>
                  ))}
                </div>
              </div>
              {main.slice(3).map(([p, k]) => (
                <NavLink key={p} to={to(p)} className={({ isActive }) => `${link({ isActive })} ${isActive ? activeBar : ''}`}>
                  {t(k)}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link
                to={switchTo}
                className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  scrolled ? 'text-[color:var(--nb-text)] hover:text-[color:var(--nb-hover)]' : 'text-ivory-muted hover:text-ivory'
                }`}
                aria-label="Switch language"
              >
                <span className={lang === 'id' ? (scrolled ? 'text-[color:var(--nb-accent)]' : 'text-gold-700') : ''}>ID</span>
                <span className="mx-1 opacity-30">/</span>
                <span className={lang === 'en' ? (scrolled ? 'text-[color:var(--nb-accent)]' : 'text-gold-700') : ''}>EN</span>
              </Link>
              <Link
                to={to('/contact')}
                className={`btn-primary hidden px-5 transition-all duration-500 sm:inline-flex ${
                  scrolled ? 'h-9 rounded-full' : 'h-10'
                }`}
              >
                {t('cta.quote')}
              </Link>
              <button
                className={`flex h-10 w-10 items-center justify-center border text-lg transition-colors hover:border-gold lg:hidden ${
                  scrolled ? 'rounded-full text-white' : 'border-line text-ivory'
                }`}
                style={scrolled ? { borderColor: bubble.border } : undefined}
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                {open ? '×' : '☰'}
              </button>
            </div>
          </div>
        </nav>

        {/* MENU MOBILE */}
        {open && (
          <div
            className={`animate-fade-in-down mt-2 border backdrop-blur-md lg:hidden ${
              scrolled ? 'rounded-3xl' : 'border-line bg-ink'
            }`}
            style={scrolled ? { background: bubble.bg, borderColor: bubble.border, boxShadow: bubble.shadow } : undefined}
          >
            <div className="flex flex-col px-5 py-3">
              {[...main.slice(0, 3), ...more, ...main.slice(3)].map(([p, k]) => (
                <NavLink
                  key={p}
                  to={to(p)}
                  className={({ isActive }) =>
                    `border-b border-white/10 px-1 py-3.5 font-mono text-[12px] uppercase tracking-[0.12em] transition-colors ${
                      scrolled
                        ? isActive
                          ? 'text-[color:var(--nb-accent)]'
                          : 'text-[color:var(--nb-text)] hover:text-[color:var(--nb-hover)]'
                        : isActive
                          ? 'text-gold-700'
                          : 'text-ivory-muted hover:text-ivory'
                    }`
                  }
                >
                  {t(k)}
                </NavLink>
              ))}
              <Link to={to('/contact')} className="btn-primary mt-5 w-full">
                {t('cta.quote')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
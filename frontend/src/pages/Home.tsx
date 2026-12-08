import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Img from '../components/Img'
import ProductCard from '../components/ProductCard'
import { usePageMeta } from '../components/Seo'
import { Counter, SectionTitle } from '../components/ui'
import type { BriquetteShape } from '../components/HeroBriquette3D'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { fmtDate, tr } from '../lib/utils'
import type { Banner, Destination, Paginated, Post, Product } from '../types'

export function CtaLink({
  href,
  className,
  children,
}: {
  href?: string | null
  className: string
  children: React.ReactNode
}) {
  const { to } = useLang()
  if (!href) return null
  return /^https?:/.test(href) ? (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
    </a>
  ) : (
    <Link to={to(href)} className={className}>
      {children}
    </Link>
  )
}

const credentials = [
  ['Material', '100% Coconut Shell'],
  ['Ash Content', '< 3%'],
  ['Calorific Value', '7,000+ kcal/kg'],
  ['Burning Time', '90–120 minutes'],
]

const HeroEmbers = lazy(() => import('../components/HeroEmbers'))
const HeroBriquette3D = lazy(() => import('../components/HeroBriquette3D'))

/* ------------------------------------------------------------------ */
/* Animasi global (keyframes) — dipasang sekali di Home                */
/* ------------------------------------------------------------------ */
const motionCss = `
@keyframes hKenBurns {
  0%   { transform: scale(1.02) translate3d(0, 0, 0); }
  100% { transform: scale(1.12) translate3d(-1.2%, -0.8%, 0); }
}
@keyframes hHeroReveal {
  0%   { opacity: 0; transform: scale(1.07); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes hWordUp   { from { transform: translateY(115%); } to { transform: translateY(0); } }
@keyframes hMarquee  { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes hProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes hFadeUp   { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }

@media (prefers-reduced-motion: no-preference) {
  .h-ken-burns {
    animation: hKenBurns 7000ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
    transform-origin: center center;
  }
  .h-hero-reveal {
    animation: hHeroReveal 1.35s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
}

@supports ((animation-timeline: view()) and (animation-range: entry)) {
  @media (prefers-reduced-motion: no-preference) {
    .hero-scroll-root {
      view-timeline: --hero-wrap;
    }
    @keyframes heroBgParallax {
      from { transform: translate3d(0, 0, 0); }
      to   { transform: translate3d(0, 140px, 0); }
    }
    @keyframes heroFgParallax {
      from { opacity: 1; transform: translate3d(0, 0, 0); }
      to   { opacity: 0.18; transform: translate3d(0, -64px, 0); }
    }
    .hero-bg-parallax {
      animation: heroBgParallax linear both;
      animation-timeline: --hero-wrap;
      animation-range: exit 0% exit 100%;
    }
    .hero-fg-parallax {
      animation: heroFgParallax linear both;
      animation-timeline: --hero-wrap;
      animation-range: exit 0% exit 100%;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .h-anim, .h-ken-burns, .h-hero-reveal { animation: none !important; }
}
`

/* ------------------------------------------------------------------ */
/* Reveal — animasi muncul saat di-scroll                              */
/* ------------------------------------------------------------------ */
type Variant = 'up' | 'left' | 'right' | 'zoom' | 'fade'

const hidden: Record<Variant, string> = {
  up: 'translate3d(0, 40px, 0)',
  left: 'translate3d(-48px, 0, 0)',
  right: 'translate3d(48px, 0, 0)',
  zoom: 'scale(0.94)',
  fade: 'none',
}

function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  variant?: Variant
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : hidden[variant],
        transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: shown ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  )
}

/* Garis progres scroll di paling atas halaman */
function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight
        const p = h > 0 ? window.scrollY / h : 0
        if (bar.current) bar.current.style.transform = `scaleX(${p})`
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]" aria-hidden="true">
      <div ref={bar} className="h-full origin-left bg-gold-700" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* HERO — sinematik full-screen                                        */
/* ------------------------------------------------------------------ */
const SLIDE_MS = 4000
const SHAPE_ORDER: BriquetteShape[] = ['cube', 'hexagonal', 'finger']

function detectBriquetteShape(text: string, index: number): BriquetteShape {
  const lower = text.toLowerCase()
  if (/\b(hex|hexagonal|bbq|sawdust|grill|lubang)\b/.test(lower)) return 'hexagonal'
  if (/\b(finger|cylinder|cylindrical|stik|stick)\b/.test(lower)) return 'finger'
  if (/\b(cube|shisha|hookah|kubus)\b/.test(lower)) return 'cube'
  return SHAPE_ORDER[index % SHAPE_ORDER.length]
}

function Hero() {
  const { lang, t } = useLang()
  const { settings } = useSite()
  const { data: banners } = useFetch<Banner[]>('/public/banners')
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [briquetteShape, setBriquetteShape] = useState<BriquetteShape>('cube')
  const root = useRef<HTMLElement>(null)
  const mouseLayer = useRef<HTMLDivElement>(null)
  const list = banners ?? []
  const count = list.length

  useEffect(() => {
    if (count < 2 || paused) return
    const id = setTimeout(() => {
      setI((x) => (x + 1) % count)
    }, SLIDE_MS)
    return () => clearTimeout(id)
  }, [count, paused, i])

  // Fallback scroll parallax hanya untuk browser tanpa CSS Scroll-Driven Animations
  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) return

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => el.style.setProperty('--sy', String(Math.min(window.scrollY, 1000))))
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onScroll()
          window.addEventListener('scroll', onScroll, { passive: true })
        } else {
          window.removeEventListener('scroll', onScroll)
        }
      },
      { threshold: 0 },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Damped pointer parallax agar gambar hero terasa hidup dan sangat halus
  useEffect(() => {
    const el = root.current
    const layer = mouseLayer.current
    if (!el || !layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let active = false
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const tick = () => {
      current.x += (target.x - current.x) * 0.055
      current.y += (target.y - current.y) * 0.055
      layer.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0) scale(1.03)`
      if (Math.abs(target.x - current.x) > 0.05 || Math.abs(target.y - current.y) > 0.05) {
        raf = requestAnimationFrame(tick)
      } else {
        active = false
      }
    }

    const startTick = () => {
      if (!active) {
        active = true
        raf = requestAnimationFrame(tick)
      }
    }

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * -18
      target.y = ((e.clientY - rect.top) / rect.height - 0.5) * -12
      startTick()
    }

    const onLeave = () => {
      target.x = 0
      target.y = 0
      startTick()
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const b = list[i]
  const title = (b ? tr(b.title, lang) : tr(settings.company?.headline, lang)) || ''
  const subtitle = b ? tr(b.subtitle, lang) : tr(settings.general?.tagline, lang)
  const facts = (settings.capacity?.stats ?? []).slice(0, 4)
  const words = title.split(' ').filter(Boolean)

  // Sinkronkan bentuk briket 3D dengan teks slide aktif (atau ganti otomatis jika slide tunggal)
  useEffect(() => {
    setBriquetteShape(detectBriquetteShape(`${title} ${subtitle ?? ''}`, i))
  }, [i, title, subtitle])

  useEffect(() => {
    if (count > 1 || paused) return
    const id = setInterval(() => {
      setBriquetteShape((prev) => SHAPE_ORDER[(SHAPE_ORDER.indexOf(prev) + 1) % SHAPE_ORDER.length])
    }, SLIDE_MS)
    return () => clearInterval(id)
  }, [count, paused])

  const handleManualShape = (next: BriquetteShape) => {
    setBriquetteShape(next)
    setPaused(true)
  }

  return (
    <section ref={root} className="hero-scroll-root relative overflow-hidden bg-cream text-ivory">
      <div
        className="relative flex min-h-[max(640px,min(92svh,900px))] flex-col"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* BACKGROUND — studio cream hangat agar siluet arang 3D terlihat kontras & tajam */}
        <div
          className="hero-bg-parallax absolute inset-0 will-change-transform"
          style={{ transform: 'translate3d(0, calc(var(--sy, 0) * 0.28px), 0)' }}
          aria-hidden="true"
        >
          <div ref={mouseLayer} className="h-hero-reveal absolute inset-0 will-change-transform" style={{ transform: 'scale(1.03)' }}>
            <div className="absolute inset-0 bg-[#F3EEE3]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(17,17,17,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.045) 1px, transparent 1px)',
                  backgroundSize: '80px 80px',
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 72% 48%, rgba(217, 84, 30, 0.12) 0%, rgba(243, 238, 227, 0) 60%)',
                }}
              />
            </div>
          </div>
        </div>

        {/* gradasi halus atas-bawah */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#FAF7F0]/50 via-transparent to-[#E5DDD0]/65"
          aria-hidden="true"
        />

        {/* Three.js atmospheric ember particles (lazy-loaded agar tidak menghalangi LCP) */}
        <Suspense fallback={null}>
          <HeroEmbers className="absolute inset-0 z-[2] opacity-45" />
        </Suspense>

        {/* CONTENT */}
        <div
          className="hero-fg-parallax container-x relative z-10 flex flex-1 flex-col justify-between gap-8 pb-8 pt-6 sm:gap-12 sm:pb-12 sm:pt-8"
          style={{
            transform: 'translate3d(0, calc(var(--sy, 0) * -0.12px), 0)',
            opacity: 'calc(1 - var(--sy, 0) * 0.0011)',
          }}
        >
          {/* top label */}
          <div className="flex items-center justify-between gap-6">
            <p
              className="h-anim font-mono text-[10px] uppercase tracking-[0.24em] text-ivory-muted"
              style={{ animation: 'hFadeUp 0.9s ease-out 100ms both' }}
            >
              {settings.general?.site_name || 'Tricoco'}
              <span className="mx-3 text-gold">/</span>
              Coconut Charcoal Briquette
            </p>
            <div className="flex items-center gap-4">
              {count > 1 && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted transition-colors hover:text-ivory"
                >
                  {paused ? 'Play' : 'Pause'}
                </button>
              )}
              <p
                className="h-anim hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ivory-muted sm:flex"
                style={{ animation: 'hFadeUp 0.9s ease-out 250ms both' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Export Division — Indonesia
              </p>
            </div>
          </div>

          {/* headline + 3D briquette showcase */}
          <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span
                className="h-anim inline-flex items-center gap-2.5 border border-line bg-white/60 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory"
                style={{ animation: 'hFadeUp 0.9s ease-out 200ms both' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                100% Coconut Shell · Export Grade
              </span>

              <h1
                key={`t-${i}`}
                aria-label={title}
                className="mt-6 font-display text-[clamp(2.3rem,5.8vw,5.2rem)] font-semibold leading-[1] tracking-[-0.04em] text-ivory"
              >
                {words.map((w, k) => (
                  <span key={k} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                    <span
                      className="h-anim inline-block"
                      style={{ animation: `hWordUp 1s cubic-bezier(0.22,1,0.36,1) ${250 + k * 90}ms both` }}
                    >
                      {w}
                    </span>
                  </span>
                ))}
              </h1>

              <p
                key={`s-${i}`}
                className="h-anim mt-6 max-w-xl text-base leading-relaxed text-ivory-muted md:text-lg"
                style={{ animation: `hFadeUp 1s ease-out ${400 + words.length * 90}ms both` }}
              >
                {subtitle}
              </p>

              <div
                key={`c-${i}`}
                className="h-anim mt-7 flex flex-wrap items-center gap-3 sm:mt-9"
                style={{ animation: `hFadeUp 1s ease-out ${550 + words.length * 90}ms both` }}
              >
                <CtaLink href={b?.cta_link || '/products'} className="btn-primary w-full sm:w-auto">
                  {b?.cta_label ? tr(b.cta_label, lang) : t('cta.viewProducts')}
                </CtaLink>
                <CtaLink href="/contact" className="btn-secondary w-full sm:w-auto">
                  {t('cta.quote')}
                </CtaLink>
              </div>
            </div>

            {/* Interactive 3D Briquette Showcase */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Suspense fallback={null}>
                <HeroBriquette3D
                  className="w-full"
                  shape={briquetteShape}
                  onShapeChange={handleManualShape}
                />
              </Suspense>
            </div>
          </div>
        </div>

        {/* STATS BAR */}
        {facts.length > 0 && (
          <div className="relative z-10 border-t border-line bg-cream-300/75 backdrop-blur-sm">
            <div className="container-x grid grid-cols-2 md:grid-cols-4">
              {facts.map((s, k) => (
                <div
                  key={k}
                  className={`h-anim py-5 md:py-6 ${k > 0 ? 'md:border-l md:border-line md:pl-8' : ''} ${k % 2 ? 'border-l border-line pl-5' : ''} ${k > 1 ? 'border-t border-line md:border-t-0' : ''}`}
                  style={{ animation: `hFadeUp 0.9s ease-out ${900 + k * 120}ms both` }}
                >
                  <p className="font-display text-2xl font-semibold tabular-nums text-ivory md:text-3xl">
                    <Counter value={s.value} />
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                    {tr(s.label, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* progress bar slide */}
        {count > 1 && (
          <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-black/10" aria-hidden="true">
            <div
              key={`p-${i}`}
              className="h-anim h-full origin-left bg-gold"
              style={{
                animation: `hProgress ${SLIDE_MS}ms linear forwards`,
                animationPlayState: paused ? 'paused' : 'running',
              }}
            />
          </div>
        )}
      </div>
    </section>
  )
}

/* Marquee spesifikasi — pengganti CredentialStrip */
function Marquee() {
  const items = [...credentials, ...credentials]
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map(([label, value], k) => (
        <div key={k} className="flex items-center gap-5 px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">{label}</span>
          <span className="font-display text-base font-medium text-white">{value}</span>
          <span aria-hidden="true" className="text-white/50">◆</span>
        </div>
      ))}
    </div>
  )
  return (
    <section className="overflow-hidden border-b border-line bg-gold-700 py-4" aria-label="Product specifications">
      <div
        className="h-anim flex w-max hover:[animation-play-state:paused]"
        style={{ animation: 'hMarquee 32s linear infinite' }}
      >
        {row}
        {row}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* HOME                                                                */
/* ------------------------------------------------------------------ */
export default function Home() {
  const { lang, t, to } = useLang()
  const { settings } = useSite()
  const { data: featured } = useFetch<Product[]>('/public/products?featured=1&limit=4')
  const { data: posts } = useFetch<Paginated<Post>>('/public/posts?per_page=3')
  const { data: dest } = useFetch<Destination[]>('/public/destinations')
  const company = settings.company
  const [lead, ...rest] = posts?.data ?? []

  usePageMeta(settings.general?.site_name || 'Briket Company', tr(settings.general?.tagline, lang))

  return (
    <>
      <style>{motionCss}</style>
      <ScrollProgress />
      <Hero />
      <Marquee />

      {/* 01 — Company */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              index="01"
              overline={t('about.title')}
              title={tr(company?.headline, lang) || 'Kualitas Arang Briket Terbaik'}
            />
          </Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal variant="left" className="lg:col-span-5">
              <p className="whitespace-pre-line text-base leading-[1.8] text-ivory-muted">
                {tr(company?.intro, lang)}
              </p>
              <Link to={to('/about')} className="btn-secondary mt-9">
                {t('cta.readMore')} <span aria-hidden="true">→</span>
              </Link>
            </Reveal>

            <Reveal variant="right" delay={150} className="lg:col-span-6 lg:col-start-7">
              <div className="border-t border-line">
                <div className="grid gap-4 border-b border-line py-6 sm:grid-cols-[110px_1fr]">
                  <span className="mono-label pt-0.5">{t('about.vision')}</span>
                  <p className="text-base leading-relaxed text-ivory">{tr(company?.vision, lang)}</p>
                </div>
                <div className="grid gap-4 border-b border-line py-6 sm:grid-cols-[110px_1fr]">
                  <span className="mono-label pt-0.5">{t('about.mission')}</span>
                  <div className="space-y-4">
                    {company?.mission?.slice(0, 4).map((m, k) => (
                      <Reveal key={k} delay={250 + k * 120} variant="right">
                        <div className="grid grid-cols-[28px_1fr] gap-3 text-sm leading-relaxed text-ivory-muted">
                          <span className="font-mono text-[11px] text-gold-700">{String(k + 1).padStart(2, '0')}</span>
                          <span>{tr(m, lang)}</span>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — Products */}
      {featured && featured.length > 0 && (
        <section className="section border-y border-line bg-surface-1">
          <div className="container-x">
            <Reveal>
              <SectionTitle index="02" overline={t('nav.products')} title={t('home.featured')} />
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, k) => (
                <Reveal key={p.id} delay={k * 110} variant="up">
                  <ProductCard p={p} index={k} />
                </Reveal>
              ))}
            </div>
            <Reveal delay={200}>
              <div className="mt-12 flex justify-end border-t border-line pt-6">
                <Link
                  to={to('/products')}
                  className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory-muted transition-colors hover:text-gold-700"
                >
                  {t('cta.viewAll')} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 03 — Export */}
      {dest && dest.length > 0 && (
        <section className="section">
          <div className="container-x">
            <Reveal>
              <SectionTitle index="03" overline={t('nav.export')} title={t('home.exportTitle')} />
            </Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <Reveal variant="left" className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-ivory-muted">{tr(settings.export?.description, lang)}</p>
                <Link
                  to={to('/export')}
                  className="mt-8 inline-flex items-center gap-3 border-b border-gold/40 pb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-700 transition-colors hover:border-gold"
                >
                  {t('cta.readMore')} <span aria-hidden="true">→</span>
                </Link>
              </Reveal>

              <Reveal variant="right" delay={150} className="lg:col-span-8">
                <div className="overflow-hidden rounded-panel border border-line bg-surface-2 shadow-card">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left text-sm">
                      <thead className="border-b border-line bg-surface-1">
                        <tr>
                          <th className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ivory-muted">No.</th>
                          <th className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ivory-muted">Market</th>
                          <th className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ivory-muted">Port</th>
                          <th className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ivory-muted">Incoterm</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {dest.map((d, k) => (
                          <tr key={d.id} className="transition-colors hover:bg-surface-1">
                            <td className="px-4 py-3.5 font-mono text-[11px] text-ivory-muted/70">
                              {String(k + 1).padStart(2, '0')}
                            </td>
                            <td className="px-4 py-3.5 font-medium text-ivory">{tr(d.country, lang)}</td>
                            <td className="px-4 py-3.5 text-ivory-muted">{d.port || '—'}</td>
                            <td className="px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-gold-700">
                              {d.incoterms || '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 04 — Journal */}
      {posts && posts.data.length > 0 && (
        <section className="section border-y border-line bg-surface-1">
          <div className="container-x">
            <Reveal>
              <SectionTitle index="04" overline={t('nav.blog')} title={t('home.latest')} />
            </Reveal>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              {lead && (
                <Reveal variant="zoom" className="lg:col-span-7">
                  <Link to={to(`/blog/${lead.slug}`)} className="group block">
                    <div className="overflow-hidden rounded-panel border border-line bg-surface-2 shadow-card">
                      <Img
                        src={lead.cover_image}
                        alt={tr(lead.title, lang)}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                      <span className="text-gold-700">{tr(lead.category?.name, lang)}</span>
                      <span className="h-px w-6 bg-line" />
                      <span>{fmtDate(lead.published_at, lang)}</span>
                    </div>
                    <h3 className="mt-3 max-w-xl font-display text-2xl font-semibold leading-snug text-ivory transition-colors group-hover:text-gold-700 md:text-3xl">
                      {tr(lead.title, lang)}
                    </h3>
                    {lead.excerpt && (
                      <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-ivory-muted">
                        {tr(lead.excerpt, lang)}
                      </p>
                    )}
                  </Link>
                </Reveal>
              )}

              {rest.length > 0 && (
                <div className="divide-y divide-line border-t border-line lg:col-span-5">
                  {rest.map((p, k) => (
                    <Reveal key={p.id} variant="right" delay={200 + k * 140}>
                      <Link to={to(`/blog/${p.slug}`)} className="group flex gap-5 py-6">
                        <div className="w-28 shrink-0 overflow-hidden rounded-industrial border border-line bg-surface-2">
                          <Img
                            src={p.cover_image}
                            alt={tr(p.title, lang)}
                            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                            {fmtDate(p.published_at, lang)}
                          </p>
                          <h4 className="mt-2 line-clamp-2 font-display text-base font-medium leading-snug text-ivory transition-colors group-hover:text-gold-700">
                            {tr(p.title, lang)}
                          </h4>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 05 — Close */}
      <section className="relative overflow-hidden border-t border-line bg-ink">
        <div className="container-x relative grid items-end gap-10 py-20 md:grid-cols-12 md:py-28">
          <Reveal className="md:col-span-8">
            <p className="mono-label mb-6">05 / Contact</p>
            <h2 className="max-w-2xl font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-ivory md:text-5xl">
              {t('home.ctaTitle')}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory-muted">{t('home.ctaText')}</p>
          </Reveal>
          <Reveal variant="right" delay={200} className="md:col-span-4 md:flex md:justify-end">
            <Link to={to('/contact')} className="btn-primary w-full md:w-auto">
              {t('cta.quote')}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
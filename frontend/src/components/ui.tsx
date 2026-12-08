import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../lib/i18n'
import { parseStat } from '../lib/utils'

function SectionHeader({
  index,
  overline,
  title,
  text,
  center,
}: {
  index?: string
  overline?: string
  title: string
  text?: string
  center?: boolean
}) {
  const label = (
    <div className="flex items-center gap-3">
      {index && <span className="font-mono text-[11px] tracking-[0.2em] text-gold-700">{index}</span>}
      {index && overline && <span className="h-px w-8 bg-line" />}
      {overline && <span className="mono-label">{overline}</span>}
    </div>
  )

  if (center) {
    return (
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <div className="mb-5 flex justify-center">{label}</div>
        <h2 className="font-display text-3xl font-semibold leading-tight text-ivory md:text-[40px]">{title}</h2>
        {text && <p className="mt-5 text-base leading-relaxed text-ivory-muted">{text}</p>}
      </div>
    )
  }

  return (
    <div className="mb-14 grid gap-6 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4">{label}</div>
      <div className="md:col-span-8">
        <h2 className="max-w-2xl font-display text-3xl font-semibold leading-[1.15] text-ivory md:text-[40px]">
          {title}
        </h2>
        {text && <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-muted">{text}</p>}
      </div>
    </div>
  )
}

export function SectionTitle({
  overline,
  title,
  text,
  center,
  index,
}: {
  overline?: string
  title: string
  text?: string
  center?: boolean
  index?: string
}) {
  return <SectionHeader index={index} overline={overline} title={title} text={text} center={center} />
}

export function PageHeader({ overline, title, text }: { overline?: string; title: string; text?: string }) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_100%_0%,rgba(217,84,30,0.12),transparent_60%)]" />
      <div className="container-x relative py-16 md:py-24">
        {overline && <p className="overline mb-5 animate-fade-in">{overline}</p>}
        <h1 className="animate-fade-in-up max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ivory md:text-6xl">
          {title}
        </h1>
        {text && (
          <p className="animate-fade-in-up mt-6 max-w-2xl text-base leading-relaxed text-ivory-muted md:text-lg">
            {text}
          </p>
        )}
      </div>
    </header>
  )
}

export function Loading() {
  const { t } = useLang()
  return (
    <div className="container-x flex flex-col items-center justify-center py-32 text-center">
      <div className="mb-5 h-7 w-7 animate-spin border border-line border-t-gold" />
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ivory-muted">{t('common.loading')}</p>
    </div>
  )
}

export function ErrorBox({ message }: { message?: string }) {
  const { t } = useLang()
  return (
    <div className="container-x py-24 text-center">
      <div className="mx-auto max-w-md border border-danger/40 bg-danger/10 p-6 text-sm text-red-700">
        <p className="font-medium">{message ?? t('common.error')}</p>
      </div>
    </div>
  )
}

export function NotFound() {
  const { t, to } = useLang()
  return (
    <div className="container-x py-32 text-center animate-fade-in">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-700">Error 404</p>
      <h1 className="mb-4 mt-4 font-display text-6xl font-semibold text-ivory">404</h1>
      <p className="mb-8 text-ivory-muted">{t('common.notFound')}</p>
      <Link to={to('/')} className="btn-primary">
        {t('common.home')}
      </Link>
    </div>
  )
}

/** Render teks paragraf sederhana: "## judul", daftar "- item", dan paragraf dipisah baris kosong. */
export function Prose({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
  return (
    <div className="prose-body">
      {blocks.map((b, i) => {
        if (b.startsWith('## ')) return <h2 key={i}>{b.slice(3)}</h2>
        if (b.split('\n').every((l) => l.startsWith('- ')))
          return <ul key={i}>{b.split('\n').map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>
        return <p key={i}>{b}</p>
      })}
    </div>
  )
}

/** Angka yang menghitung naik saat masuk viewport (sekali). */
export function Counter({ value }: { value: string }) {
  const parsed = parseStat(value)
  const [shown, setShown] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!parsed || !ref.current) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(parsed.num)
      return
    }
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const dur = 1400
      const tick = (now: number) => {
        const p = Math.min((now - start) / dur, 1)
        setShown(parsed.num * (1 - Math.pow(1 - p, 3)))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  if (!parsed) return <span>{value}</span>
  const decimals = parsed.num % 1 ? 1 : 0
  return (
    <span ref={ref} className="tabular-nums">
      {parsed.prefix}
      {shown.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}
      {parsed.suffix}
    </span>
  )
}

export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { key: T; label: string }[]
  value: T
  onChange: (k: T) => void
}) {
  return (
    <div role="tablist" className="flex gap-7 overflow-x-auto border-b border-line">
      {tabs.map((tb) => (
        <button
          key={tb.key}
          role="tab"
          aria-selected={value === tb.key}
          onClick={() => onChange(tb.key)}
          className={`-mb-px whitespace-nowrap border-b py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
            value === tb.key ? 'border-gold-700 text-gold-700' : 'border-transparent text-ivory-muted hover:text-ivory'
          }`}
        >
          {tb.label}
        </button>
      ))}
    </div>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>
}

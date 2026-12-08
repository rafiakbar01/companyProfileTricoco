import type { Bi, Lang } from '../types'

/** Ambil teks sesuai bahasa; fallback ke bahasa lain bila kosong. */
export function tr(v: Bi | string | null | undefined, lang: Lang): string {
  if (!v) return ''
  if (typeof v === 'string') return v
  const other: Lang = lang === 'id' ? 'en' : 'id'
  return (v[lang] || v[other] || '').toString()
}

export const fmtNum = (n?: number | null) => (n == null ? '' : new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n))

export function fmtDate(d: string | null | undefined, lang: Lang): string {
  if (!d) return ''
  return new Date(d).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** "500 Ton" -> {prefix:'', num:500, suffix:' Ton'} */
export function parseStat(v: string): { prefix: string; num: number; suffix: string } | null {
  const m = /^(\D*?)([\d][\d.,]*)(.*)$/.exec(v.trim())
  if (!m) return null
  const num = parseFloat(m[2].replace(/,/g, ''))
  return Number.isNaN(num) ? null : { prefix: m[1], num, suffix: m[3] }
}

export const periodLabel = (p: string | null | undefined, lang: Lang) => {
  const map: Record<string, Bi> = {
    month: { id: 'bulan', en: 'month' },
    year: { id: 'tahun', en: 'year' },
    week: { id: 'minggu', en: 'week' },
  }
  return p ? tr(map[p] ?? { id: p, en: p }, lang) : ''
}

export function youtubeEmbed(url: string): string | null {
  const m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/.exec(url)
  return m ? `https://www.youtube.com/embed/${m[1]}` : null
}

export function buildWaUrl(phone?: string | null, message?: string | null): string {
  if (!phone) return ''
  const clean = phone.replace(/\D/g, '')
  return message ? `https://wa.me/${clean}?text=${encodeURIComponent(message)}` : `https://wa.me/${clean}`
}

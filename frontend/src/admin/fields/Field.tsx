/* eslint-disable @typescript-eslint/no-explicit-any */
import { createContext, useContext, useState, type ChangeEvent, type ReactNode } from 'react'
import { assetUrl, uploadFile } from '../../lib/api'
import { translateText } from '../../lib/translator'
import { useFetch } from '../../lib/useFetch'
import type { Bi, Lang } from '../../types'

export type Vals = Record<string, any>
export interface Opt { value: string | number; label: string }
export interface From { resource: string; labelKey: string; bi?: boolean }

export type Field = { name: string; label: string; hint?: string; required?: boolean } & (
  | { type: 'text' | 'number' | 'date' | 'datetime' }
  | { type: 'textarea' | 'bi' | 'biarea'; rows?: number }
  | { type: 'image' | 'file' | 'images' | 'switch' | 'bilist' | 'media' }
  | { type: 'select'; options?: Opt[]; from?: From; nullable?: boolean }
  | { type: 'multi'; from: From }
  | { type: 'repeater'; fields: Field[]; addLabel?: string }
)

const LangCtx = createContext<Lang>('id')

/** Nilai kosong untuk satu set field (dipakai untuk form baru dan item repeater baru). */
export function emptyValues(fields: Field[]): Vals {
  const v: Vals = {}
  for (const f of fields) {
    switch (f.type) {
      case 'bi': case 'biarea': v[f.name] = { id: '', en: '' }; break
      case 'switch': v[f.name] = false; break
      case 'images': case 'bilist': case 'repeater': case 'multi': v[f.name] = []; break
      case 'select': v[f.name] = f.nullable ? null : ''; break
      case 'number': v[f.name] = ''; break
      default: v[f.name] = ''
    }
  }
  return v
}

/** Apakah ada konten ID yang belum punya terjemahan EN? (penanda titik di tab EN) */
export function missingEn(fields: Field[], vals: Vals): boolean {
  return fields.some((f) => {
    const v = vals?.[f.name]
    if (f.type === 'bi' || f.type === 'biarea') return !!v?.id && !v?.en
    if (f.type === 'bilist') return (v ?? []).some((x: Bi) => x?.id && !x?.en)
    if (f.type === 'repeater') return (v ?? []).some((item: Vals) => missingEn(f.fields, item))
    return false
  })
}

export function LangTabs({
  lang,
  onChange,
  warnEn,
  onAutoTranslate,
  translating,
}: {
  lang: Lang
  onChange: (l: Lang) => void
  warnEn?: boolean
  onAutoTranslate?: () => void
  translating?: boolean
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="inline-flex rounded-lg border border-stone-300 bg-white p-1" role="tablist" aria-label="Bahasa konten">
        {(['id', 'en'] as Lang[]).map((l) => (
          <button
            key={l}
            type="button"
            role="tab"
            aria-selected={lang === l}
            onClick={() => onChange(l)}
            className={`relative rounded-md px-4 py-1.5 text-sm font-semibold transition-colors ${
              lang === l ? 'bg-burgundy-700 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            {l.toUpperCase()}
            {l === 'en' && warnEn && (
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-white" title="Terjemahan EN belum lengkap" />
            )}
          </button>
        ))}
      </div>

      {onAutoTranslate && (
        <button
          type="button"
          onClick={onAutoTranslate}
          disabled={translating}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 shadow-sm transition hover:bg-amber-100 active:scale-95 disabled:opacity-50"
          title="Otomatis terjemahkan semua input ID ke EN"
        >
          {translating ? (
            <>
              <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-amber-800 border-t-transparent" />
              <span>Menerjemahkan…</span>
            </>
          ) : (
            <>
              <span>⚡</span>
              <span>Auto-Translate Semua (ID → EN)</span>
            </>
          )}
        </button>
      )}
    </div>
  )
}

export function FormLang({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangCtx.Provider value={lang}>{children}</LangCtx.Provider>
}

function useOptions(from?: From): Opt[] {
  const { data } = useFetch<{ data: any[] }>(from ? `/admin/${from.resource}?per_page=200` : null, { cache: false })
  if (!from || !data) return []
  return data.data.map((it) => ({
    value: it.id,
    label: from.bi ? it[from.labelKey]?.id || it[from.labelKey]?.en || `#${it.id}` : String(it[from.labelKey] ?? `#${it.id}`),
  }))
}

function ImageInput({ value, onChange, kind }: { value?: string | null; onChange: (v: string | null) => void; kind: 'image' | 'file' }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  async function pick(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setErr('')
    try { onChange(await uploadFile(file)) } catch (x) { setErr((x as Error).message) } finally { setBusy(false); e.target.value = '' }
  }
  const isImg = value && /\.(jpe?g|png|webp|gif)$/i.test(value)
  return (
    <div className="flex items-center gap-3">
      {value && (isImg
        ? <img src={assetUrl(value)} alt="" className="h-16 w-16 rounded-lg border border-stone-200 object-cover" />
        : <a href={assetUrl(value)} target="_blank" rel="noreferrer" className="text-sm text-burgundy-700 underline">Lihat berkas</a>)}
      <label className="abtn-outline cursor-pointer">
        {busy ? 'Mengunggah…' : value ? 'Ganti' : 'Unggah'}
        <input type="file" hidden accept={kind === 'image' ? 'image/*' : 'image/*,application/pdf'} onChange={pick} />
      </label>
      {value && <button type="button" className="text-sm text-danger" onClick={() => onChange(null)}>Hapus</button>}
      {err && <span className="text-xs text-danger">{err}</span>}
    </div>
  )
}

function BiFieldInput({
  f,
  value,
  onChange,
}: {
  f: { type: string; rows?: number }
  value: Bi | undefined
  onChange: (v: Bi) => void
}) {
  const lang = useContext(LangCtx)
  const [translating, setTranslating] = useState(false)
  const v: Bi = value ?? {}

  const handleIdChange = (text: string) => {
    // Jika EN kosong atau masih sama dengan ID sebelumnya, EN otomatis mengikuti ID!
    const shouldSyncEn = !v.en || v.en === (v.id ?? '')
    onChange({
      ...v,
      id: text,
      en: shouldSyncEn ? text : v.en,
    })
  }

  const handleEnChange = (text: string) => {
    onChange({ ...v, en: text })
  }

  const handleTranslateOne = async () => {
    if (!v.id) return
    setTranslating(true)
    try {
      const res = await translateText(v.id, 'id', 'en')
      onChange({ ...v, en: res })
    } catch (err) {
      console.error(err)
    } finally {
      setTranslating(false)
    }
  }

  const ph = lang === 'en' ? 'English (otomatis mengikuti ID, edit untuk menyesuaikan)' : 'Bahasa Indonesia'

  return (
    <div className="space-y-1.5">
      {f.type === 'bi' ? (
        <input
          className="admin-input"
          placeholder={ph}
          value={v[lang] ?? ''}
          onChange={(e) => (lang === 'id' ? handleIdChange(e.target.value) : handleEnChange(e.target.value))}
        />
      ) : (
        <textarea
          className="admin-input"
          placeholder={ph}
          rows={f.rows ?? 5}
          value={v[lang] ?? ''}
          onChange={(e) => (lang === 'id' ? handleIdChange(e.target.value) : handleEnChange(e.target.value))}
        />
      )}

      {lang === 'en' && v.id && (
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span className="truncate max-w-[70%]">
            Sumber ID: <span className="italic text-stone-700">"{v.id}"</span>
          </span>
          <button
            type="button"
            onClick={handleTranslateOne}
            disabled={translating}
            className="inline-flex items-center gap-1 rounded bg-stone-100 px-2 py-0.5 text-xs font-semibold text-burgundy-700 hover:bg-stone-200 disabled:opacity-50"
            title="Terjemahkan teks ID ke bahasa Inggris"
          >
            {translating ? 'Menerjemahkan…' : '✨ Terjemahkan dari ID'}
          </button>
        </div>
      )}
    </div>
  )
}

function BiListInput({
  value,
  onChange,
}: {
  value: Bi[] | undefined
  onChange: (v: Bi[]) => void
}) {
  const lang = useContext(LangCtx)
  const list: Bi[] = value ?? []
  const [translatingIdx, setTranslatingIdx] = useState<number | null>(null)

  const handleIdChange = (i: number, val: string) => {
    onChange(
      list.map((x, k) => {
        if (k !== i) return x
        const shouldSyncEn = !x.en || x.en === (x.id ?? '')
        return {
          ...x,
          id: val,
          en: shouldSyncEn ? val : x.en,
        }
      })
    )
  }

  const handleEnChange = (i: number, val: string) => {
    onChange(list.map((x, k) => (k === i ? { ...x, en: val } : x)))
  }

  const translateRow = async (i: number) => {
    const item = list[i]
    if (!item?.id) return
    setTranslatingIdx(i)
    try {
      const res = await translateText(item.id, 'id', 'en')
      onChange(list.map((x, k) => (k === i ? { ...x, en: res } : x)))
    } catch (err) {
      console.error(err)
    } finally {
      setTranslatingIdx(null)
    }
  }

  return (
    <div className="space-y-2">
      {list.map((it, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            className="admin-input flex-1"
            placeholder={lang === 'en' ? 'English (otomatis mengikuti ID)' : 'Bahasa Indonesia'}
            value={it?.[lang] ?? ''}
            onChange={(e) =>
              lang === 'id' ? handleIdChange(i, e.target.value) : handleEnChange(i, e.target.value)
            }
          />
          {lang === 'en' && it?.id && (
            <button
              type="button"
              onClick={() => translateRow(i)}
              disabled={translatingIdx === i}
              className="abtn-outline whitespace-nowrap text-xs text-burgundy-700 disabled:opacity-50"
              title="Terjemahkan baris ini dari ID"
            >
              {translatingIdx === i ? '…' : '✨ Terjemahkan'}
            </button>
          )}
          <button
            type="button"
            className="abtn-outline text-danger"
            onClick={() => onChange(list.filter((_, k) => k !== i))}
            aria-label="Hapus"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        type="button"
        className="abtn-outline"
        onClick={() => onChange([...list, { id: '', en: '' }])}
      >
        + Tambah
      </button>
    </div>
  )
}

function FieldInput({ f, value, onChange }: { f: Field; value: any; onChange: (v: any) => void }) {
  const selectOpts = useOptions(f.type === 'select' ? f.from : undefined)
  const multiOpts = useOptions(f.type === 'multi' ? f.from : undefined)

  switch (f.type) {
    case 'text': case 'number': case 'date':
      return <input className="admin-input" type={f.type} step={f.type === 'number' ? 'any' : undefined} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
    case 'datetime':
      return <input className="admin-input" type="datetime-local" value={value ? String(value).slice(0, 16) : ''} onChange={(e) => onChange(e.target.value || null)} />
    case 'textarea':
      return <textarea className="admin-input" rows={f.rows ?? 4} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
    case 'bi': case 'biarea':
      return <BiFieldInput f={f} value={value} onChange={onChange} />
    case 'bilist':
      return <BiListInput value={value} onChange={onChange} />
    case 'image': case 'file':
      return <ImageInput value={value} onChange={onChange} kind={f.type} />
    case 'media':
      return (
        <div className="space-y-2">
          <ImageInput value={value && !/^https?:/.test(value) ? value : null} onChange={onChange} kind="image" />
          <input className="admin-input" placeholder="atau tempel URL (mis. link YouTube)" value={value ?? ''} onChange={(e) => onChange(e.target.value || null)} />
        </div>
      )
    case 'images': {
      const list: { path: string }[] = value ?? []
      return (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-3">
            {list.map((it, i) => (
              <div key={i} className="relative">
                <img src={assetUrl(it.path)} alt="" className="h-24 w-24 rounded-lg border border-stone-200 object-cover" />
                {i === 0 && <span className="absolute left-1 top-1 rounded bg-gold px-1.5 text-[10px] font-bold text-black">Utama</span>}
                <div className="mt-1 flex justify-between text-xs">
                  <button type="button" disabled={i === 0} onClick={() => { const n = [...list]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; onChange(n) }} className="text-stone-600 disabled:opacity-30">←</button>
                  <button type="button" onClick={() => onChange(list.filter((_, k) => k !== i))} className="text-danger">Hapus</button>
                </div>
              </div>
            ))}
          </div>
          <ImageInput value={null} kind="image" onChange={(p) => p && onChange([...list, { path: p }])} />
        </div>
      )
    }
    case 'switch':
      return (
        <label className="inline-flex cursor-pointer items-center gap-2">
          <input type="checkbox" className="h-5 w-5 accent-burgundy-700" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          <span className="text-sm text-stone-600">{value ? 'Ya' : 'Tidak'}</span>
        </label>
      )
    case 'select': {
      const opts = f.options ?? selectOpts
      return (
        <select className="admin-input" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? (f.nullable ? null : '') : /^\d+$/.test(e.target.value) && f.from ? Number(e.target.value) : e.target.value)}>
          {(f.nullable || !f.required) && <option value="">— Pilih —</option>}
          {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      )
    }
    case 'multi': {
      const ids: number[] = value ?? []
      return (
        <div className="flex flex-wrap gap-2">
          {multiOpts.map((o) => {
            const on = ids.includes(Number(o.value))
            return (
              <button type="button" key={o.value} onClick={() => onChange(on ? ids.filter((x) => x !== Number(o.value)) : [...ids, Number(o.value)])}
                className={`rounded-full border px-3 py-1.5 text-sm ${on ? 'border-burgundy-700 bg-burgundy-700 text-white' : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'}`}>
                {on ? '✓ ' : ''}{o.label}
              </button>
            )
          })}
          {multiOpts.length === 0 && <span className="text-sm text-stone-500">Belum ada data.</span>}
        </div>
      )
    }
    case 'repeater': {
      const items: Vals[] = value ?? []
      const move = (i: number, d: number) => {
        const n = [...items]
        const j = i + d
        if (j < 0 || j >= n.length) return
        ;[n[i], n[j]] = [n[j], n[i]]
        onChange(n)
      }
      return (
        <div className="space-y-3">
          {items.map((it, i) => (
            <div key={i} className="rounded-lg border border-stone-200 bg-stone-50 p-3">
              <div className="mb-2 flex items-center justify-between text-xs text-stone-500">
                <span>#{i + 1}</span>
                <span className="flex gap-3">
                  <button type="button" onClick={() => move(i, -1)} className="hover:text-stone-900">↑</button>
                  <button type="button" onClick={() => move(i, 1)} className="hover:text-stone-900">↓</button>
                  <button type="button" onClick={() => onChange(items.filter((_, k) => k !== i))} className="text-danger">Hapus</button>
                </span>
              </div>
              <FieldsForm fields={f.fields} values={it} onChange={(nv) => onChange(items.map((x, k) => (k === i ? nv : x)))} />
            </div>
          ))}
          <button type="button" className="abtn-outline" onClick={() => onChange([...items, emptyValues(f.fields)])}>{f.addLabel ?? '+ Tambah baris'}</button>
        </div>
      )
    }
  }
}

export function FieldsForm({ fields, values, onChange }: { fields: Field[]; values: Vals; onChange: (v: Vals) => void }) {
  const lang = useContext(LangCtx)
  return (
    <div className="space-y-4">
      {fields.map((f) => {
        const isBi = f.type === 'bi' || f.type === 'biarea' || f.type === 'bilist'
        return (
          <div key={f.name}>
            <label className="admin-label">
              {f.label}{f.required && <span className="text-danger"> *</span>}
              {isBi && <span className="ml-2 rounded bg-stone-200 px-1.5 py-0.5 text-[10px] font-bold text-stone-600">{lang.toUpperCase()}</span>}
            </label>
            <FieldInput f={f} value={values?.[f.name]} onChange={(v) => onChange({ ...values, [f.name]: v })} />
            {f.hint && <p className="mt-1 text-xs text-stone-500">{f.hint}</p>}
          </div>
        )
      })}
    </div>
  )
}

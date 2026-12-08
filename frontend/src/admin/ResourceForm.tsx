import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ApiError, api } from '../lib/api'
import { autoTranslateVals } from '../lib/translator'
import type { Lang } from '../types'
import { RESOURCES } from './config'
import { FieldsForm, FormLang, LangTabs, missingEn, type Vals } from './fields/Field'

export function flattenErrors(e: unknown): string[] {
  if (e instanceof ApiError) {
    const list = Object.values(e.errors).flat()
    return list.length ? list : [e.message]
  }
  return [(e as Error).message]
}

/** Remount saat resource/id berubah agar state form tidak terbawa. */
export default function ResourceForm() {
  const { resource = '', id } = useParams()
  return <ResourceFormInner key={`${resource}/${id ?? 'new'}`} />
}

function ResourceFormInner() {
  const { resource = '', id } = useParams()
  const cfg = RESOURCES[resource]
  const nav = useNavigate()
  const [vals, setVals] = useState<Vals | null>(id ? null : cfg?.defaults?.() ?? {})
  const [lang, setLang] = useState<Lang>('id')
  const [tab, setTab] = useState(0)
  const [errors, setErrors] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [translating, setTranslating] = useState(false)

  useEffect(() => {
    if (!cfg || !id) return
    api.get<Vals>(`/admin/${resource}/${id}`).then(setVals).catch((e) => setErrors(flattenErrors(e)))
  }, [resource, id, cfg])

  if (!cfg) return <p>Halaman tidak ditemukan.</p>
  if (!vals) return <p className="text-stone-500">{errors[0] ?? 'Memuat…'}</p>

  const allFields = cfg.groups.flatMap((g) => g.fields)
  const group = cfg.groups[tab] ?? cfg.groups[0]

  async function handleAutoTranslate() {
    if (!vals) return
    setTranslating(true)
    try {
      const updated = await autoTranslateVals(allFields, vals)
      setVals(updated)
    } catch (err) {
      console.error('Auto translate error:', err)
    } finally {
      setTranslating(false)
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setSaving(true)
    setErrors([])
    try {
      if (id) await api.put(`/admin/${resource}/${id}`, vals)
      else await api.post(`/admin/${resource}`, vals)
      nav(`/admin/${resource}`)
    } catch (err) {
      setErrors(flattenErrors(err))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally { setSaving(false) }
  }

  return (
    <form onSubmit={submit} className="max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to={`/admin/${resource}`} className="text-sm text-burgundy-700 hover:underline">← {cfg.title}</Link>
          <h1 className="font-display text-2xl font-bold text-burgundy-700">{id ? 'Edit' : 'Tambah'} {cfg.singular}</h1>
        </div>
        <LangTabs
          lang={lang}
          onChange={setLang}
          warnEn={missingEn(allFields, vals)}
          onAutoTranslate={handleAutoTranslate}
          translating={translating}
        />
      </div>

      {errors.length > 0 && (
        <ul className="mb-4 list-disc rounded-lg bg-red-50 p-4 pl-8 text-sm text-danger">{errors.map((m, i) => <li key={i}>{m}</li>)}</ul>
      )}

      {cfg.groups.length > 1 && (
        <div className="mb-5 flex gap-1 overflow-x-auto border-b border-stone-200">
          {cfg.groups.map((g, i) => (
            <button type="button" key={g.title} onClick={() => setTab(i)}
              className={`-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium ${i === tab ? 'border-burgundy-700 text-burgundy-700' : 'border-transparent text-stone-500 hover:text-stone-800'}`}>
              {g.title}
            </button>
          ))}
        </div>
      )}

      <div className="rounded-xl border border-stone-200 bg-white p-6">
        <FormLang lang={lang}>
          <FieldsForm fields={group.fields} values={vals} onChange={setVals} />
        </FormLang>
      </div>

      <div className="sticky bottom-0 mt-6 flex gap-3 border-t border-stone-200 bg-[#F7F4EF] py-4">
        <button type="submit" disabled={saving} className="abtn-primary">{saving ? 'Menyimpan…' : 'Simpan'}</button>
        <Link to={`/admin/${resource}`} className="abtn-outline">Batal</Link>
      </div>
    </form>
  )
}

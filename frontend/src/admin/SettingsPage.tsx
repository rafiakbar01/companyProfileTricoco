import { useEffect, useState, type FormEvent } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../lib/api'
import { autoTranslateVals } from '../lib/translator'
import type { Lang } from '../types'
import { SETTINGS } from './config'
import { FieldsForm, FormLang, LangTabs, emptyValues, missingEn, type Vals } from './fields/Field'
import { flattenErrors } from './ResourceForm'

export default function SettingsPage() {
  const { key = '' } = useParams()
  const cfg = SETTINGS[key]
  const [vals, setVals] = useState<Vals | null>(null)
  const [lang, setLang] = useState<Lang>('id')
  const [msg, setMsg] = useState<{ ok: boolean; text: string[] } | null>(null)
  const [saving, setSaving] = useState(false)
  const [translating, setTranslating] = useState(false)

  useEffect(() => {
    if (!cfg) return
    setVals(null)
    setMsg(null)
    api.get<Record<string, Vals | null>>('/admin/settings')
      .then((all) => setVals({ ...emptyValues(cfg.fields), ...(all[key] ?? {}) }))
      .catch((e) => setMsg({ ok: false, text: flattenErrors(e) }))
  }, [key, cfg])

  if (!cfg) return <p>Halaman tidak ditemukan.</p>
  if (!vals) return <p className="text-stone-500">{msg?.text[0] ?? 'Memuat…'}</p>

  async function handleAutoTranslate() {
    if (!vals || !cfg) return
    setTranslating(true)
    try {
      const updated = await autoTranslateVals(cfg.fields, vals)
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
    setMsg(null)
    try {
      await api.put(`/admin/settings/${key}`, { value: vals })
      setMsg({ ok: true, text: ['Perubahan tersimpan.'] })
    } catch (err) { setMsg({ ok: false, text: flattenErrors(err) }) } finally { setSaving(false) }
  }

  return (
    <form onSubmit={submit} className="max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-burgundy-700">{cfg.title}</h1>
        <LangTabs
          lang={lang}
          onChange={setLang}
          warnEn={missingEn(cfg.fields, vals)}
          onAutoTranslate={handleAutoTranslate}
          translating={translating}
        />
      </div>
      {msg && (
        <ul className={`mb-4 rounded-lg p-4 text-sm ${msg.ok ? 'bg-green-50 text-green-800' : 'list-disc bg-red-50 pl-8 text-danger'}`}>
          {msg.text.map((m, i) => <li key={i} className={msg.ok ? 'list-none' : ''}>{m}</li>)}
        </ul>
      )}
      <div className="rounded-xl border border-stone-200 bg-white p-6">
        <FormLang lang={lang}><FieldsForm fields={cfg.fields} values={vals} onChange={setVals} /></FormLang>
      </div>
      <div className="sticky bottom-0 mt-6 border-t border-stone-200 bg-[#F7F4EF] py-4">
        <button type="submit" disabled={saving} className="abtn-primary">{saving ? 'Menyimpan…' : 'Simpan perubahan'}</button>
      </div>
    </form>
  )
}

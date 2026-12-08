import type { Field, Vals } from '../admin/fields/Field'
import type { Bi } from '../types'

/**
 * Menerjemahkan teks dari Bahasa Indonesia ke Bahasa Inggris
 * Menggunakan endpoint Google Translate (client=gtx) dengan fallback ke MyMemory API.
 */
export async function translateText(text: string, from = 'id', to = 'en'): Promise<string> {
  const trimmed = text.trim()
  if (!trimmed) return text

  // 1. Coba Google Translate gtx
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(trimmed)}`
    const res = await fetch(url)
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = data[0].map((chunk: unknown[]) => (Array.isArray(chunk) ? chunk[0] : '')).join('')
        if (translated) return translated
      }
    }
  } catch (err) {
    console.warn('Google Translate API failed, trying fallback...', err)
  }

  // 2. Fallback: MyMemory API
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(trimmed)}&langpair=${from}|${to}`
    const res = await fetch(url)
    if (res.ok) {
      const data = await res.json()
      if (data?.responseData?.translatedText) {
        return data.responseData.translatedText
      }
    }
  } catch (err) {
    console.warn('MyMemory Translate API failed:', err)
  }

  // Jika semua gagal (mis. offline), kembalikan teks asli
  return text
}

/**
 * Menerjemahkan seluruh nilai form secara rekursif dari ID ke EN untuk semua field bilingual.
 */
export async function autoTranslateVals(fields: Field[], vals: Vals): Promise<Vals> {
  const updated: Vals = { ...vals }

  for (const f of fields) {
    if (f.type === 'bi' || f.type === 'biarea') {
      const v: Bi = updated[f.name] ?? {}
      if (v.id && v.id.trim()) {
        try {
          const translated = await translateText(v.id, 'id', 'en')
          updated[f.name] = { ...v, en: translated }
        } catch {
          if (!v.en) updated[f.name] = { ...v, en: v.id }
        }
      }
    } else if (f.type === 'bilist') {
      const list: Bi[] = updated[f.name] ?? []
      const translatedList = await Promise.all(
        list.map(async (it) => {
          if (it?.id && it.id.trim()) {
            try {
              const translated = await translateText(it.id, 'id', 'en')
              return { ...it, en: translated }
            } catch {
              return { ...it, en: it.en || it.id }
            }
          }
          return it
        })
      )
      updated[f.name] = translatedList
    } else if (f.type === 'repeater') {
      const items: Vals[] = updated[f.name] ?? []
      const translatedItems = await Promise.all(
        items.map((item) => autoTranslateVals(f.fields, item))
      )
      updated[f.name] = translatedItems
    }
  }

  return updated
}


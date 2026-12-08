import { useState } from 'react'
import Img from '../components/Img'
import Lightbox from '../components/Lightbox'
import { usePageMeta } from '../components/Seo'
import { Counter, PageHeader, SectionTitle } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { tr } from '../lib/utils'

export default function Capacity() {
  const { lang, t } = useLang()
  const { settings } = useSite()
  const c = settings.capacity
  const [open, setOpen] = useState<number | null>(null)
  usePageMeta(`${t('capacity.title')} | ${settings.general?.site_name ?? ''}`, tr(c?.description, lang))
  const gallery = c?.gallery ?? []

  return (
    <>
      <PageHeader overline={t('nav.capacity')} title={t('capacity.title')} text={tr(c?.description, lang)} />

      {/* Production Stats */}
      {c?.stats && c.stats.length > 0 && (
        <section className="border-b border-line bg-surface-1 py-12">
          <div className="container-x grid grid-cols-2 gap-6 md:grid-cols-4">
            {c.stats.map((s, i) => (
              <div key={i} className="border-t border-line pt-6">
                <div className="font-display text-4xl font-semibold text-gold-700">
                  <Counter value={s.value} />
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">{tr(s.label, lang)}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Production Lines */}
      {c?.lines && c.lines.length > 0 && (
        <section className="section bg-ink">
          <div className="container-x">
            <SectionTitle overline={t('nav.capacity')} title={t('capacity.lines')} />
            <div className="grid gap-6 md:grid-cols-3">
              {c.lines.map((l, i) => (
                <div key={i} className="border border-line bg-surface-2 p-7 transition-colors hover:border-gold/50">
                  <span className="font-display text-3xl font-semibold text-gold-700">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-ivory">{tr(l.name, lang)}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory-muted">{tr(l.description, lang)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Factory Gallery */}
      {gallery.length > 0 && (
        <section className="section border-t border-line bg-surface-2">
          <div className="container-x">
            <SectionTitle overline={t('nav.capacity')} title={t('capacity.gallery')} />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setOpen(i)}
                  className="group relative overflow-hidden rounded-panel border border-line bg-surface-1 shadow-sm"
                  aria-label={`Foto ${i + 1}`}
                >
                  <Img
                    src={g.path}
                    alt={`Fasilitas ${i + 1}`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-3xl text-white opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2/90 text-xl text-ivory shadow">
                      ⤢
                    </span>
                  </div>
                </button>
              ))}
            </div>
            {open !== null && (
              <Lightbox
                items={gallery.map((g) => ({ type: 'image' as const, path: g.path, caption: '' }))}
                index={open}
                onClose={() => setOpen(null)}
                onChange={setOpen}
              />
            )}
          </div>
        </section>
      )}
    </>
  )
}

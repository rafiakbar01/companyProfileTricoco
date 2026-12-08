import { useState } from 'react'
import Img from '../components/Img'
import Lightbox from '../components/Lightbox'
import { usePageMeta } from '../components/Seo'
import { ErrorBox, Loading, PageHeader } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { tr, youtubeEmbed } from '../lib/utils'
import type { Album } from '../types'

export default function Gallery() {
  const { lang, t } = useLang()
  const { settings } = useSite()
  const { data, loading, error } = useFetch<Album[]>('/public/albums')
  const [albumId, setAlbumId] = useState<number | 'all'>('all')
  const [open, setOpen] = useState<number | null>(null)
  usePageMeta(`${t('gallery.title')} | ${settings.general?.site_name ?? ''}`)

  const albums = data ?? []
  const items = albums.filter((a) => albumId === 'all' || a.id === albumId).flatMap((a) => a.items)
  const tab = (a: boolean) =>
    `-mb-px whitespace-nowrap border-b py-3.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
      a ? 'border-gold-700 text-gold-700' : 'border-transparent text-ivory-muted hover:text-ivory'
    }`

  return (
    <>
      <PageHeader overline={t('nav.gallery')} title={t('gallery.title')} />
      <section className="section bg-ink">
        <div className="container-x">
          {loading && !data ? (
            <Loading />
          ) : error || !data ? (
            <ErrorBox />
          ) : (
            <>
              <div className="mb-10 flex gap-6 overflow-x-auto border-b border-line" role="tablist">
                <button
                  role="tab"
                  aria-selected={albumId === 'all'}
                  className={tab(albumId === 'all')}
                  onClick={() => setAlbumId('all')}
                >
                  {t('products.all')}
                </button>
                {albums.map((a) => (
                  <button
                    role="tab"
                    aria-selected={albumId === a.id}
                    key={a.id}
                    className={tab(albumId === a.id)}
                    onClick={() => setAlbumId(a.id)}
                  >
                    {tr(a.name, lang)}
                  </button>
                ))}
              </div>

              {items.length === 0 ? (
                <div className="rounded-panel border border-line bg-surface-2 py-16 text-center text-ivory-muted shadow-sm">
                  <p>{t('gallery.empty')}</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {items.map((it, i) => (
                    <button
                      key={it.id}
                      onClick={() => setOpen(i)}
                      aria-label={tr(it.caption, lang) || `Item ${i + 1}`}
                      className="card card-hover group relative overflow-hidden rounded-panel border border-line bg-surface-1 p-0 shadow-card"
                    >
                      <Img
                        src={it.type === 'image' ? it.path : null}
                        alt={tr(it.caption, lang)}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-4xl text-white opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
                        {it.type === 'video' && it.path && youtubeEmbed(it.path) ? (
                          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-xl text-white shadow-lg">
                            ▶
                          </span>
                        ) : (
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-2/90 text-2xl text-ivory shadow-lg">
                            ⤢
                          </span>
                        )}
                      </span>
                      {it.caption && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 text-left text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          {tr(it.caption, lang)}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {open !== null && (
                <Lightbox
                  items={items.map((it) => ({
                    type: it.type,
                    path: it.path,
                    caption: tr(it.caption, lang),
                  }))}
                  index={open}
                  onClose={() => setOpen(null)}
                  onChange={setOpen}
                />
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}

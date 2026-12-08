import { Link, useSearchParams } from 'react-router-dom'
import Img from '../components/Img'
import { usePageMeta } from '../components/Seo'
import { ErrorBox, Loading, PageHeader } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { fmtDate, tr } from '../lib/utils'
import type { Paginated, Post, PostCategory } from '../types'

export default function Blog() {
  const { lang, t, to } = useLang()
  const { settings } = useSite()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const q = params.get('q') ?? ''
  const page = Number(params.get('page') ?? 1)

  const qs = new URLSearchParams({ page: String(page) })
  if (category) qs.set('category', category)
  if (q) qs.set('q', q)
  const { data: cats } = useFetch<PostCategory[]>('/public/post-categories')
  const { data, loading, error } = useFetch<Paginated<Post>>(`/public/posts?${qs}`)
  usePageMeta(`${t('blog.title')} | ${settings.general?.site_name ?? ''}`)

  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params)
    if (v) n.set(k, v)
    else n.delete(k)
    if (k !== 'page') n.delete('page')
    setParams(n, { replace: true })
  }
  const tab = (a: boolean) =>
    `border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
      a
        ? 'border-gold bg-gold text-white'
        : 'border-line bg-transparent text-ivory-muted hover:border-gold hover:text-ivory'
    }`
  const [first, ...rest] = data?.data ?? []

  return (
    <>
      <PageHeader overline={t('nav.blog')} title={t('blog.title')} />
      <section className="section bg-ink">
        <div className="container-x">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              <button className={tab(!category)} onClick={() => set('category', '')}>
                {t('products.all')}
              </button>
              {cats?.map((c) => (
                <button
                  key={c.id}
                  className={tab(category === c.slug)}
                  onClick={() => set('category', c.slug)}
                >
                  {tr(c.name, lang)}
                </button>
              ))}
            </div>
            <input
              className="input md:max-w-xs shadow-sm"
              type="search"
              placeholder={t('blog.search')}
              defaultValue={q}
              onChange={(e) => set('q', e.target.value)}
              aria-label={t('blog.search')}
            />
          </div>

          {loading && !data ? (
            <Loading />
          ) : error || !data ? (
            <ErrorBox />
          ) : data.data.length === 0 ? (
            <div className="rounded-panel border border-line bg-surface-2 py-16 text-center text-ivory-muted shadow-sm">
              <p>{t('blog.empty')}</p>
            </div>
          ) : (
            <>
              {page === 1 && first && (
                <Link
                  to={to(`/blog/${first.slug}`)}
                  className="card card-hover mb-10 grid overflow-hidden bg-surface-2 md:grid-cols-2"
                >
                  <div className="overflow-hidden bg-surface-1">
                    <Img
                      src={first.cover_image}
                      alt={tr(first.title, lang)}
                      className="aspect-video h-full w-full object-cover transition-transform duration-500 hover:scale-105 md:aspect-auto"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-10">
                    <p className="overline mb-3">{tr(first.category?.name, lang)}</p>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-ivory md:text-3xl">
                      {tr(first.title, lang)}
                    </h2>
                    <p className="mt-3.5 text-base leading-relaxed text-ivory-muted">{tr(first.excerpt, lang)}</p>
                    <p className="mt-5 text-xs font-semibold text-ivory-muted">{fmtDate(first.published_at, lang)}</p>
                  </div>
                </Link>
              )}
              <div className="grid gap-6 md:grid-cols-3">
                {(page === 1 ? rest : data.data).map((p) => (
                  <Link
                    key={p.id}
                    to={to(`/blog/${p.slug}`)}
                    className="card card-hover group overflow-hidden bg-surface-2"
                  >
                    <div className="overflow-hidden bg-surface-1">
                      <Img
                        src={p.cover_image}
                        alt={tr(p.title, lang)}
                        className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <p className="overline mb-2">{tr(p.category?.name, lang)}</p>
                      <h3 className="font-display text-lg font-bold text-ivory transition-colors group-hover:text-gold-700">
                        {tr(p.title, lang)}
                      </h3>
                      <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ivory-muted">
                        {tr(p.excerpt, lang)}
                      </p>
                      <p className="mt-4 text-xs font-medium text-ivory-muted">{fmtDate(p.published_at, lang)}</p>
                    </div>
                  </Link>
                ))}
              </div>
              {data.last_page > 1 && (
                <div className="mt-12 flex items-center justify-center gap-4">
                  <button
                    className="btn-secondary"
                    disabled={page <= 1}
                    onClick={() => set('page', String(page - 1))}
                  >
                    {t('blog.prev')}
                  </button>
                  <span className="text-sm font-semibold text-ivory-muted">
                    {data.current_page} / {data.last_page}
                  </span>
                  <button
                    className="btn-secondary"
                    disabled={page >= data.last_page}
                    onClick={() => set('page', String(page + 1))}
                  >
                    {t('blog.next')}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}

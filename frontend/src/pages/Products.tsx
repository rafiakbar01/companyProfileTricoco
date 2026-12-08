import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { usePageMeta } from '../components/Seo'
import { ErrorBox, Loading, PageHeader } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { tr } from '../lib/utils'
import type { Category, Product } from '../types'

export default function Products() {
  const { lang, t } = useLang()
  const { settings } = useSite()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const q = params.get('q') ?? ''
  const qs = new URLSearchParams()
  if (category) qs.set('category', category)
  if (q) qs.set('q', q)

  const { data: cats } = useFetch<Category[]>('/public/categories')
  const { data, loading, error } = useFetch<Product[]>(`/public/products${qs.toString() ? '?' + qs : ''}`)
  usePageMeta(`${t('products.title')} | ${settings.general?.site_name ?? ''}`)

  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params)
    if (v) n.set(k, v)
    else n.delete(k)
    setParams(n, { replace: true })
  }
  const tab = (active: boolean) =>
    `border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
      active
        ? 'border-gold bg-gold text-white'
        : 'border-line bg-transparent text-ivory-muted hover:border-gold hover:text-ivory'
    }`

  return (
    <>
      <PageHeader overline={t('nav.products')} title={t('products.title')} text={tr(settings.general?.tagline, lang)} />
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
              placeholder={t('products.search')}
              defaultValue={q}
              onChange={(e) => set('q', e.target.value)}
              aria-label={t('products.search')}
            />
          </div>
          {loading && !data ? (
            <Loading />
          ) : error ? (
            <ErrorBox />
          ) : data && data.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="rounded-panel border border-line bg-surface-2 py-16 text-center text-ivory-muted shadow-sm">
              <p className="text-base">{t('products.empty')}</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

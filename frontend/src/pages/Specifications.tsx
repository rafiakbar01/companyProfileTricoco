import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/Seo'
import { ErrorBox, Loading, PageHeader } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { tr } from '../lib/utils'
import type { Bi, Product } from '../types'

export default function Specifications() {
  const { lang, t, to } = useLang()
  const { settings } = useSite()
  const { data, loading, error } = useFetch<Product[]>('/public/products')
  usePageMeta(`${t('specs.title')} | ${settings.general?.site_name ?? ''}`)

  // baris = gabungan semua parameter (kunci: nama EN/ID huruf kecil)
  const rows = new Map<string, Bi>()
  data?.forEach((p) =>
    p.specs.forEach((s) => {
      const k = (s.parameter.en || s.parameter.id || '').toLowerCase()
      if (k && !rows.has(k)) rows.set(k, s.parameter)
    })
  )
  const cell = (p: Product, k: string) => {
    const s = p.specs.find((x) => (x.parameter.en || x.parameter.id || '').toLowerCase() === k)
    return s ? `${s.value}${s.unit ? ' ' + s.unit : ''}` : '–'
  }

  return (
    <>
      <PageHeader overline={t('nav.specs')} title={t('specs.title')} text={t('specs.intro')} />
      <section className="section bg-ink">
        <div className="container-x">
          {loading && !data ? (
            <Loading />
          ) : error || !data ? (
            <ErrorBox />
          ) : (
            <div className="overflow-x-auto rounded-panel border border-line bg-surface-2 shadow-card">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-line bg-surface-1 text-ivory-muted">
                  <tr>
                    <th className="px-6 py-4 font-mono text-[10px] font-medium uppercase tracking-[0.16em]">{t('specs.parameter')}</th>
                    {data.map((p) => (
                      <th key={p.id} className="px-6 py-4 font-display text-sm font-semibold normal-case">
                        <Link to={to(`/products/${p.slug}`)} className="text-ivory-muted transition-colors hover:text-gold-700">
                          {tr(p.name, lang)}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[...rows.entries()].map(([k, label], i) => (
                    <tr
                      key={k}
                      className={`transition-colors hover:bg-surface-3 ${i % 2 ? 'bg-surface-1' : 'bg-surface-2'}`}
                    >
                      <td className="px-6 py-4 text-ivory">{tr(label, lang)}</td>
                      {data.map((p) => (
                        <td key={p.id} className="px-6 py-4 font-mono text-[12px] tabular-nums text-ivory">
                          {cell(p, k)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

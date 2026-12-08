import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/Seo'
import { ErrorBox, Loading, PageHeader, SectionTitle } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { fmtNum, tr } from '../lib/utils'
import type { Product } from '../types'

export default function Moq() {
  const { lang, t, to } = useLang()
  const { settings } = useSite()
  const { data, loading, error } = useFetch<Product[]>('/public/products')
  usePageMeta(`MOQ | ${settings.general?.site_name ?? ''}`, tr(settings.moq?.note, lang))

  return (
    <>
      <PageHeader overline="MOQ" title={t('moq.title')} text={tr(settings.moq?.note, lang)} />
      <section className="section bg-ink">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="border-t border-line pt-6">
              <SectionTitle title={t('moq.terms')} />
              <ul className="space-y-3.5">
                {settings.moq?.terms?.map((x, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-ivory">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs font-bold text-gold-700">
                      ✓
                    </span>
                    <span className="leading-relaxed">{tr(x, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2">
            <SectionTitle title={t('moq.perProduct')} />
            {loading && !data ? (
              <Loading />
            ) : error || !data ? (
              <ErrorBox />
            ) : (
              <div className="overflow-x-auto rounded-panel border border-line bg-surface-2 shadow-card">
                <table className="w-full min-w-[460px] text-left text-sm">
                  <thead className="border-b border-line bg-surface-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                    <tr>
                      <th className="px-6 py-4 font-medium">{t('moq.product')}</th>
                      <th className="px-6 py-4 font-medium">MOQ</th>
                      <th className="px-6 py-4 text-right" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {data.map((p, i) => (
                      <tr
                        key={p.id}
                        className={`transition-colors hover:bg-surface-3 ${i % 2 ? 'bg-surface-1' : 'bg-surface-2'}`}
                      >
                        <td className="px-6 py-4 font-semibold text-ivory">
                          <Link to={to(`/products/${p.slug}`)} className="transition hover:text-gold-700">
                            {tr(p.name, lang)}
                          </Link>
                        </td>
                        <td className="px-6 py-4 tabular-nums text-ivory font-medium">
                          <span className="inline-block rounded-industrial bg-surface-3 px-2.5 py-1 font-mono text-[12px] font-medium text-ivory">
                            {p.moq_value ? `${fmtNum(p.moq_value)} ${p.moq_unit ?? ''}` : '–'}
                          </span>
                          {p.moq_note && (
                            <span className="mt-1 block text-xs text-ivory-muted font-normal">
                              {tr(p.moq_note, lang)}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link
                            to={to(`/contact?product=${p.id}`)}
                            className="inline-flex items-center gap-1 font-semibold text-gold-700 transition hover:text-gold-600 hover:translate-x-1"
                          >
                            {t('cta.quote')} →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

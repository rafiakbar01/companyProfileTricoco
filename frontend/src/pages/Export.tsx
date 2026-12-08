import { usePageMeta } from '../components/Seo'
import { Chip, PageHeader, SectionTitle } from '../components/ui'
import { assetUrl } from '../lib/api'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { tr } from '../lib/utils'
import type { Certification, Destination } from '../types'

export default function Export() {
  const { lang, t } = useLang()
  const { settings } = useSite()
  const e = settings.export
  const { data: dest } = useFetch<Destination[]>('/public/destinations')
  const { data: certs } = useFetch<Certification[]>('/public/certifications')
  usePageMeta(`${t('export.title')} | ${settings.general?.site_name ?? ''}`, tr(e?.description, lang))

  return (
    <>
      <PageHeader overline={t('nav.export')} title={t('export.title')} text={tr(e?.description, lang)} />

      {/* Export Capabilities & Logistics */}
      <section className="section bg-ink">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {e?.loading_port && (
            <div className="card p-7 bg-surface-2 shadow-card transition-all hover:border-gold/50">
              <p className="overline mb-2">{t('export.loadingPort')}</p>
              <p className="font-display text-2xl font-bold text-ivory">{e.loading_port}</p>
            </div>
          )}
          <div className="card p-7 bg-surface-2 shadow-card transition-all hover:border-gold/50">
            <p className="overline mb-3">{t('export.incoterms')}</p>
            <div className="flex flex-wrap gap-2">
              {e?.incoterms?.map((i, k) => (
                <Chip key={k}>{i.name}</Chip>
              ))}
            </div>
          </div>
          <div className="card p-7 bg-surface-2 shadow-card transition-all hover:border-gold/50">
            <p className="overline mb-3">{t('export.documents')}</p>
            <ul className="space-y-2 text-sm text-ivory">
              {e?.documents?.map((d, k) => (
                <li key={k} className="flex items-center gap-2.5">
                  <span className="h-1 w-1 shrink-0 bg-gold-700" />
                  <span>{tr(d.title, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Destinations Table */}
      {dest && dest.length > 0 && (
        <section className="section border-t border-line bg-surface-1">
          <div className="container-x">
            <SectionTitle overline={t('nav.export')} title={t('export.destinations')} />
            <div className="overflow-x-auto rounded-panel border border-line bg-surface-2 shadow-card">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="border-b border-line bg-surface-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                  <tr>
                    <th className="px-6 py-4 font-medium">{t('export.country')}</th>
                    <th className="px-6 py-4 font-medium">{t('export.port')}</th>
                    <th className="px-6 py-4 font-medium">{t('export.incoterms')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {dest.map((d, idx) => (
                    <tr
                      key={d.id}
                      className={`transition-colors hover:bg-surface-3 ${idx % 2 ? 'bg-surface-1' : 'bg-surface-2'}`}
                    >
                      <td className="px-6 py-4 font-semibold text-ivory">{tr(d.country, lang)}</td>
                      <td className="px-6 py-4 text-ivory-muted">{d.port}</td>
                      <td className="px-6 py-4 text-ivory-muted">{d.incoterms}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Export Certifications */}
      {certs && certs.length > 0 && (
        <section className="section border-t border-line bg-surface-2">
          <div className="container-x">
            <SectionTitle overline={t('nav.export')} title={t('export.certs')} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {certs.map((c) => (
                <div key={c.id} className="card p-6 bg-surface-2 shadow-card transition-all hover:border-gold/50">
                  <h3 className="font-display text-lg font-bold text-ivory">{c.name}</h3>
                  <p className="mt-2 text-sm text-ivory-muted">{c.issuer}</p>
                  {c.number && <p className="mt-1 text-xs text-ivory-muted font-mono">No: {c.number}</p>}
                  {c.file && (
                    <a
                      href={assetUrl(c.file)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-700 hover:underline"
                    >
                      Download PDF ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

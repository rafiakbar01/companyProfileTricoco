import Img from '../components/Img'
import { usePageMeta } from '../components/Seo'
import { PageHeader, Prose, SectionTitle } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { tr } from '../lib/utils'

export default function About() {
  const { lang, t } = useLang()
  const { settings } = useSite()
  const c = settings.company
  usePageMeta(`${t('about.title')} | ${settings.general?.site_name ?? ''}`, tr(c?.vision, lang))

  return (
    <>
      <PageHeader overline={settings.general?.site_name} title={t('about.title')} text={tr(c?.headline, lang)} />

      <section className="section bg-surface-2">
        <div className="container-x grid items-center gap-12 md:grid-cols-2">
          <div className="prose-body">
            <Prose text={tr(c?.intro, lang)} />
          </div>
          <div className="overflow-hidden rounded-panel border border-line shadow-card">
            <Img
              src={c?.image}
              alt={t('about.title')}
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-surface-2">
        <div className="container-x grid gap-8 md:grid-cols-2">
          <div className="card p-8 bg-surface-2 transition-all hover:border-gold/50">
            <p className="overline mb-3 font-bold">{t('about.vision')}</p>
            <p className="font-display text-2xl font-bold leading-snug text-ivory">{tr(c?.vision, lang)}</p>
          </div>
          <div className="card p-8 bg-surface-2 transition-all hover:border-gold/50">
            <p className="overline mb-3 font-bold">{t('about.mission')}</p>
            <ol className="space-y-3.5">
              {c?.mission?.map((m, i) => (
                <li key={i} className="flex gap-3 text-ivory">
                  <span className="mt-0.5 font-display text-base font-bold text-gold-700">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span className="leading-relaxed">{tr(m, lang)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {c?.history && (
        <section className="section bg-surface-2">
          <div className="container-x">
            <SectionTitle overline={c.founded_year ? `Est. ${c.founded_year}` : undefined} title={t('about.history')} />
            <div className="max-w-3xl">
              <Prose text={tr(c.history, lang)} />
            </div>
          </div>
        </section>
      )}

      {c?.values && c.values.length > 0 && (
        <section className="section border-t border-line bg-ink">
          <div className="container-x">
            <SectionTitle overline={settings.general?.site_name} title={t('about.values')} />
            <div className="grid gap-6 md:grid-cols-3">
              {c.values.map((v, i) => (
                <div key={i} className="card p-6 bg-surface-2 transition-all hover:border-gold/50 hover:shadow-card-hover">
                  <h3 className="mb-2.5 font-display text-xl font-bold text-ivory">{tr(v.title, lang)}</h3>
                  <p className="text-sm leading-relaxed text-ivory-muted">{tr(v.text, lang)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

import Img from '../components/Img'
import { usePageMeta } from '../components/Seo'
import { ErrorBox, Loading, PageHeader } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { tr } from '../lib/utils'
import type { Packaging as Pack } from '../types'

export default function Packaging() {
  const { lang, t, to } = useLang()
  const { settings } = useSite()
  const { data, loading, error } = useFetch<Pack[]>('/public/packagings')
  usePageMeta(`${t('packaging.title')} | ${settings.general?.site_name ?? ''}`)

  return (
    <>
      <PageHeader overline={t('nav.packaging')} title={t('packaging.title')} text={tr(settings.packaging?.intro, lang)} />
      <section className="section bg-ink">
        <div className="container-x">
          {loading && !data ? (
            <Loading />
          ) : error || !data ? (
            <ErrorBox />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((k) => (
                <div key={k.id} className="card card-hover overflow-hidden bg-surface-2">
                  <div className="overflow-hidden bg-surface-1">
                    <Img
                      src={k.image}
                      alt={tr(k.name, lang)}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-ivory">{tr(k.name, lang)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory-muted">{tr(k.description, lang)}</p>
                    <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
                      {k.size && (
                        <div className="flex justify-between">
                          <dt className="text-ivory-muted">{t('packaging.size')}</dt>
                          <dd className="font-semibold text-ivory">{k.size}</dd>
                        </div>
                      )}
                      {k.dimension && (
                        <div className="flex justify-between">
                          <dt className="text-ivory-muted">{t('packaging.dimension')}</dt>
                          <dd className="font-semibold text-ivory">{k.dimension}</dd>
                        </div>
                      )}
                      {k.material && (
                        <div className="flex justify-between">
                          <dt className="text-ivory-muted">{t('packaging.material')}</dt>
                          <dd className="font-semibold text-ivory">{tr(k.material, lang)}</dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {settings.packaging?.private_label && (
        <section className="section border-t border-line bg-surface-1">
          <div className="container-x text-center">
            <p className="overline mb-3">{t('packaging.privateLabel')}</p>
            <p className="mx-auto max-w-2xl font-display text-2xl font-bold text-ivory md:text-3xl">
              {tr(settings.packaging.private_label, lang)}
            </p>
            <a href={to('/contact')} className="btn-primary mt-8">
              {t('cta.contact')}
            </a>
          </div>
        </section>
      )}
    </>
  )
}

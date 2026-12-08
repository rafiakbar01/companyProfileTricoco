import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Img from '../components/Img'
import ProductCard from '../components/ProductCard'
import { usePageMeta } from '../components/Seo'
import { Chip, ErrorBox, Loading, NotFound, Tabs } from '../components/ui'
import { assetUrl } from '../lib/api'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { fmtNum, periodLabel, tr } from '../lib/utils'
import type { Product } from '../types'
import SpecTable from '../components/SpecTable'

type Tab = 'spec' | 'packaging' | 'cert' | 'custom'

export default function ProductDetail() {
  const { slug } = useParams()
  const { lang, t, to } = useLang()
  const { settings } = useSite()
  const { data: p, loading, error } = useFetch<Product>(`/public/products/${slug}`)
  const { data: all } = useFetch<Product[]>('/public/products')
  const [tab, setTab] = useState<Tab>('spec')
  const [img, setImg] = useState(0)

  usePageMeta(
    p ? `${tr(p.seo_title, lang) || tr(p.name, lang)} | ${settings.general?.site_name ?? ''}` : '',
    p ? tr(p.seo_description, lang) || tr(p.summary, lang) : undefined
  )

  if (loading && !p) return <Loading />
  if (error && (error as { status?: number }).status === 404) return <NotFound />
  if (error || !p) return <ErrorBox />

  const images = p.images ?? []
  const info = [
    { label: t('product.moq'), value: p.moq_value ? `${fmtNum(p.moq_value)} ${p.moq_unit ?? ''}` : '-', note: tr(p.moq_note, lang) },
    { label: t('product.capacity'), value: p.capacity_value ? `${fmtNum(p.capacity_value)} ${p.capacity_unit ?? ''} / ${periodLabel(p.capacity_period, lang)}` : '-' },
    { label: t('product.leadTime'), value: tr(p.lead_time, lang) || '-' },
    { label: t('product.origin'), value: tr(p.origin, lang) || '-' },
  ]
  const tabs: { key: Tab; label: string }[] = [
    { key: 'spec', label: t('product.spec') },
    { key: 'packaging', label: t('product.packaging') },
    { key: 'cert', label: t('product.cert') },
    { key: 'custom', label: t('product.custom') },
  ]
  const related = (all ?? []).filter((x) => x.id !== p.id && x.product_category_id === p.product_category_id).slice(0, 3)

  return (
    <>
      <div className="border-b border-line bg-surface-2">
        <nav className="container-x py-3.5 text-sm text-ivory-muted" aria-label="Breadcrumb">
          <Link to={to('/')} className="hover:text-gold-700">{t('nav.home')}</Link>
          <span className="mx-2">/</span>
          <Link to={to('/products')} className="hover:text-gold-700">{t('nav.products')}</Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-ivory">{tr(p.name, lang)}</span>
        </nav>
      </div>

      <section className="section bg-ink">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-panel border border-line bg-surface-2 shadow-card">
              {images[img]?.path ? (
                <img
                  src={assetUrl(images[img].path)}
                  alt={tr(p.name, lang)}
                  className="aspect-[4/3] w-full object-cover transition-all duration-300"
                />
              ) : (
                <Img alt={tr(p.name, lang)} className="aspect-[4/3] w-full object-cover" />
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-5 gap-3">
                {images.map((im, i) => (
                  <button
                    key={i}
                    onClick={() => setImg(i)}
                    aria-label={`Image ${i + 1}`}
                    className={`overflow-hidden rounded-industrial border transition-all duration-200 ${
                      i === img ? 'border-gold' : 'border-line hover:border-gold/50'
                    }`}
                  >
                    <Img src={im.path} className="aspect-square w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="overline mb-3">{tr(p.category?.name, lang)}</p>
            <h1 className="font-display text-4xl font-semibold text-ivory md:text-5xl">{tr(p.name, lang)}</h1>
            {p.is_dummy && (
              <p className="mt-2.5 inline-block rounded-industrial bg-gold/10 px-2.5 py-1 text-xs font-semibold text-gold-700 border border-gold/30">
                {t('common.dummyNote')}
              </p>
            )}
            <p className="mt-5 text-lg leading-relaxed text-ivory-muted">{tr(p.summary, lang)}</p>
            {p.certifications.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {p.certifications.map((c) => (
                  <Chip key={c.id}>{c.name}</Chip>
                ))}
              </div>
            )}
            <div className="mt-8">
              <Link to={to(`/contact?product=${p.id}`)} className="btn-primary">
                {t('cta.quote')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Specs Overview Banner */}
      <section className="border-y border-line bg-surface-1">
        <div className="container-x grid grid-cols-2 gap-4 py-8 lg:grid-cols-4">
          {info.map((i) => (
            <div key={i.label} className="border-t border-line pt-5">
              <p className="overline mb-1.5 text-xs">{i.label}</p>
              <p className="font-display text-xl font-bold text-ivory">{i.value}</p>
              {i.note && <p className="mt-1 text-xs text-ivory-muted">{i.note}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Specs & Tabs */}
      <section className="section bg-ink">
        <div className="container-x">
          <Tabs tabs={tabs} value={tab} onChange={setTab} />
          <div className="pt-8">
            {tab === 'spec' && (
              <div className="animate-fade-in">
                <p className="mb-6 max-w-3xl whitespace-pre-line text-base leading-relaxed text-ivory-muted">
                  {tr(p.description, lang)}
                </p>
                <SpecTable specs={p.specs} />
              </div>
            )}
            {tab === 'packaging' && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
                {p.packagings.map((k) => (
                  <div key={k.id} className="border border-line bg-surface-2">
                    <Img src={k.image} alt={tr(k.name, lang)} className="aspect-video w-full object-cover" />
                    <div className="p-6">
                      <h3 className="font-display text-lg font-bold text-ivory">{tr(k.name, lang)}</h3>
                      <p className="mt-2 text-sm text-ivory-muted">
                        {[k.size, k.dimension, tr(k.material, lang)].filter(Boolean).join(' • ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {tab === 'cert' && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
                {p.certifications.map((c) => (
                  <div key={c.id} className="border border-line bg-surface-2 p-6">
                    <h3 className="font-display text-lg font-bold text-ivory">{c.name}</h3>
                    <p className="mt-2 text-sm text-ivory-muted">{[c.issuer, c.number].filter(Boolean).join(' • ')}</p>
                    {c.file && (
                      <a
                        href={assetUrl(c.file)}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-700 hover:underline"
                      >
                        Lihat Sertifikat PDF →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
            {tab === 'custom' && (
              <div className="max-w-2xl border border-line bg-surface-2 p-7 animate-fade-in">
                <ul className="space-y-3.5">
                  {p.customizations.map((c, i) => (
                    <li key={i} className="flex items-start gap-3 text-ivory">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs font-bold text-gold-700">
                        ✓
                      </span>
                      <span className="leading-relaxed">{tr(c.text, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section border-t border-line bg-surface-1">
          <div className="container-x">
            <h2 className="mb-8 font-display text-3xl font-bold tracking-tight text-ivory">{t('product.related')}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ProductCard key={r.id} p={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

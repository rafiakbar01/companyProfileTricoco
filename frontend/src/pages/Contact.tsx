import { useSearchParams } from 'react-router-dom'
import InquiryForm from '../components/InquiryForm'
import { usePageMeta } from '../components/Seo'
import { PageHeader } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { buildWaUrl, tr } from '../lib/utils'

export default function Contact() {
  const { lang, t } = useLang()
  const { settings } = useSite()
  const [params] = useSearchParams()
  const c = settings.contact
  const productId = params.get('product') ? Number(params.get('product')) : undefined
  usePageMeta(`${t('contact.title')} | ${settings.general?.site_name ?? ''}`)

  const siteName = settings.general?.site_name || 'Tricoco'
  const waMsg =
    lang === 'id'
      ? `Halo ${siteName}, saya ingin konsultasi mengenai spesifikasi produk dan penawaran ekspor.`
      : `Hello ${siteName} team, I would like to consult about your product specifications and export quotation.`
  const waUrl = buildWaUrl(c?.whatsapp, waMsg)

  const item = (label: string, value?: React.ReactNode) =>
    value ? (
      <div className="border-b border-line pb-3 last:border-none last:pb-0">
        <p className="overline mb-1.5">{label}</p>
        <div className="text-sm font-semibold text-ivory">{value}</div>
      </div>
    ) : null

  return (
    <>
      <PageHeader overline={t('nav.contact')} title={t('contact.title')} text="Hubungi tim kami untuk konsultasi spesifikasi, permintaan sampel, atau penawaran harga ekspor." />
      <section className="section bg-ink">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="space-y-5 border border-line bg-surface-2 p-7">
              <h3 className="font-display text-xl font-semibold text-ivory">Informasi Kontak</h3>
              {item(t('contact.address'), tr(c?.address, lang))}
              {item(
                t('contact.email'),
                c?.email && (
                  <a className="text-gold-700 transition hover:underline" href={`mailto:${c.email}`}>
                    {c.email}
                  </a>
                )
              )}
              {item(
                t('contact.phone'),
                c?.phone && (
                  <a className="text-ivory transition hover:text-gold-700" href={`tel:${c.phone}`}>
                    {c.phone}
                  </a>
                )
              )}
              {item(
                'WhatsApp',
                c?.whatsapp && (
                  <a
                    className="inline-flex items-center gap-1.5 font-bold text-[#1EBE5D] hover:underline"
                    target="_blank"
                    rel="noreferrer"
                    href={waUrl}
                  >
                    +{c.whatsapp} (Chat Langsung)
                  </a>
                )
              )}
              {item(t('contact.hours'), tr(c?.hours, lang))}

              <div className="pt-2">
                <p className="overline mb-2">Media Sosial</p>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  {c?.instagram && (
                    <a
                      className="rounded-industrial border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ivory-muted transition-colors hover:border-gold hover:text-gold-700"
                      href={c.instagram}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Instagram
                    </a>
                  )}
                  {c?.linkedin && (
                    <a
                      className="rounded-industrial border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ivory-muted transition-colors hover:border-gold hover:text-gold-700"
                      href={c.linkedin}
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn
                    </a>
                  )}
                  {c?.facebook && (
                    <a
                      className="rounded-industrial border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ivory-muted transition-colors hover:border-gold hover:text-gold-700"
                      href={c.facebook}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Facebook
                    </a>
                  )}
                </div>
              </div>
            </div>

            {c?.map_embed && (
              <div className="overflow-hidden rounded-panel border border-line shadow-card">
                <iframe
                  src={c.map_embed}
                  title="Lokasi Pabrik / Kantor"
                  loading="lazy"
                  className="h-72 w-full"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>
          <div className="lg:col-span-3">
            <InquiryForm productId={productId} />
          </div>
        </div>
      </section>
    </>
  )
}

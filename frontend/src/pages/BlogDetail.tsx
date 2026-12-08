import { Link, useParams } from 'react-router-dom'
import Img from '../components/Img'
import { usePageMeta } from '../components/Seo'
import { ErrorBox, Loading, NotFound, Prose } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/site'
import { useFetch } from '../lib/useFetch'
import { fmtDate, tr } from '../lib/utils'
import type { Paginated, Post } from '../types'

export default function BlogDetail() {
  const { slug } = useParams()
  const { lang, t, to } = useLang()
  const { settings } = useSite()
  const { data: post, loading, error } = useFetch<Post>(`/public/posts/${slug}`)
  const { data: list } = useFetch<Paginated<Post>>('/public/posts?per_page=4')
  usePageMeta(
    post ? `${tr(post.title, lang)} | ${settings.general?.site_name ?? ''}` : '',
    post ? tr(post.excerpt, lang) : undefined
  )

  if (loading && !post) return <Loading />
  if (error && (error as { status?: number }).status === 404) return <NotFound />
  if (error || !post) return <ErrorBox />

  const related = (list?.data ?? []).filter((p) => p.id !== post.id).slice(0, 3)
  const url = typeof window !== 'undefined' ? window.location.href : ''

  return (
    <>
      <header className="relative overflow-hidden border-b border-line bg-ink py-16 md:py-20">
        <div className="container-x max-w-3xl">
          <Link
            to={to('/blog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition hover:text-gold-600 hover:-translate-x-1"
          >
            ← {t('cta.backToList')}
          </Link>
          <p className="overline mb-3 mt-6">{tr(post.category?.name, lang)}</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ivory md:text-5xl">
            {tr(post.title, lang)}
          </h1>
          <p className="mt-4 text-sm font-medium text-ivory-muted">{fmtDate(post.published_at, lang)}</p>
        </div>
      </header>

      <article className="section bg-ink">
        <div className="container-x max-w-3xl">
          <div className="mb-10 overflow-hidden rounded-panel border border-line shadow-card">
            <Img
              src={post.cover_image}
              alt={tr(post.title, lang)}
              className="aspect-video w-full object-cover"
            />
          </div>
          <div className="prose-body">
            <Prose text={tr(post.content, lang)} />
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-line pt-6 text-sm">
            <span className="font-semibold text-ivory">Bagikan artikel ini:</span>
            <a
              className="rounded-industrial border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ivory-muted transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              target="_blank"
              rel="noreferrer"
              href={`https://wa.me/?text=${encodeURIComponent(url)}`}
            >
              WhatsApp
            </a>
            <a
              className="rounded-industrial border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ivory-muted transition-colors hover:border-[#0A66C2] hover:text-[#0A66C2]"
              target="_blank"
              rel="noreferrer"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            >
              LinkedIn
            </a>
            <a
              className="rounded-industrial border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ivory-muted transition-colors hover:border-[#1877F2] hover:text-[#1877F2]"
              target="_blank"
              rel="noreferrer"
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
            >
              Facebook
            </a>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section border-t border-line bg-surface-1">
          <div className="container-x">
            <h2 className="mb-8 font-display text-3xl font-bold tracking-tight text-ivory">{t('blog.related')}</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((p) => (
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
                    <p className="mt-2 text-xs font-medium text-ivory-muted">{fmtDate(p.published_at, lang)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

import { Link } from 'react-router-dom'
import { useLang } from '../lib/i18n'
import { tr } from '../lib/utils'
import type { Product } from '../types'
import Img from './Img'

export default function ProductCard({ p, index }: { p: Product; index?: number }) {
  const { lang, to, t } = useLang()
  return (
    <Link
      to={to(`/products/${p.slug}`)}
      className="group flex flex-col overflow-hidden rounded-panel border border-line bg-surface-2 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-gold/50 hover:shadow-card-hover"
    >
      <div className="relative overflow-hidden bg-surface-1">
        <Img
          src={p.images?.[0]?.path}
          alt={tr(p.name, lang)}
          className="aspect-[4/3] w-full object-cover opacity-95 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {index !== undefined && (
          <span className="absolute left-3 top-3 font-mono text-[10px] tracking-[0.14em] text-white/80 mix-blend-difference">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
        {p.is_featured && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 bg-ink/80 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-gold-700 backdrop-blur-sm">
            <span className="h-1 w-1 bg-gold-700" /> Featured
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mono-label mb-2">{tr(p.category?.name, lang)}</p>
        <h3 className="font-display text-lg font-semibold leading-snug text-ivory transition-colors group-hover:text-gold-700">
          {tr(p.name, lang)}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ivory-muted">
          {tr(p.summary, lang)}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-muted">
          <span>{t('cta.viewDetail')}</span>
          <span className="text-gold-700 transition-transform duration-300 group-hover:translate-x-1">→</span>
        </div>
      </div>
    </Link>
  )
}

import { useEffect } from 'react'
import { assetUrl } from '../lib/api'
import { youtubeEmbed } from '../lib/utils'
import Img from './Img'

export interface LightboxItem { type: 'image' | 'video'; path?: string | null; caption: string }

export default function Lightbox({ items, index, onClose, onChange }: {
  items: LightboxItem[]; index: number; onClose: () => void; onChange: (i: number) => void
}) {
  const item = items[index]
  const prev = () => onChange((index - 1 + items.length) % items.length)
  const next = () => onChange((index + 1) % items.length)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  const embed = item.type === 'video' && item.path ? youtubeEmbed(item.path) : null

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#0F0E0C]/95 p-4" onClick={onClose}>
      <button aria-label="Close" onClick={onClose} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center text-3xl text-white/60 transition-colors hover:text-white">×</button>
      <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); prev() }} className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-4xl text-white/60 transition-colors hover:text-white sm:left-6">‹</button>
      <button aria-label="Next" onClick={(e) => { e.stopPropagation(); next() }} className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-4xl text-white/60 transition-colors hover:text-white sm:right-6">›</button>
      <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        {embed ? (
          <iframe src={embed} title={item.caption} className="aspect-video w-full rounded-none" allowFullScreen />
        ) : item.path && item.type === 'image' ? (
          <img src={assetUrl(item.path)} alt={item.caption} className="max-h-[75vh] w-full rounded-none object-contain" />
        ) : (
          <Img alt={item.caption} className="aspect-video w-full rounded-none" />
        )}
        {item.caption && <p className="mt-3 text-center text-sm text-white/55">{item.caption}</p>}
      </div>
    </div>
  )
}

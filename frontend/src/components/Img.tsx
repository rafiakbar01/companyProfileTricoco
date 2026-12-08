import { useState } from 'react'
import { assetUrl } from '../lib/api'

/** Gambar dengan placeholder brand (permukaan gelap + aksen ember) bila belum ada file / gagal dimuat. */
export default function Img({ src, alt = '', className = '' }: { src?: string | null; alt?: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-surface-1 ${className}`}
      >
        <svg viewBox="0 0 64 64" className="h-1/3 max-h-16 w-1/3 max-w-16 text-gold/40" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M32 6 54 19v26L32 58 10 45V19z" />
          <path d="M32 18 44 25v14L32 46 20 39V25z" />
        </svg>
      </div>
    )
  }
  return <img src={assetUrl(src)} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}

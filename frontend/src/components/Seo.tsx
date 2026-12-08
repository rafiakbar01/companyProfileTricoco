import { useEffect } from 'react'

/** Mengatur <title> dan meta description (SPA). Untuk SEO penuh sebaiknya tambahkan SSR/prerender saat produksi. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    if (title) document.title = title
    if (description !== undefined) {
      let el = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        el.name = 'description'
        document.head.appendChild(el)
      }
      el.content = description
    }

    let fav = document.querySelector('link[rel="icon"]') as HTMLLinkElement | null
    if (!fav) {
      fav = document.createElement('link')
      fav.rel = 'icon'
      fav.type = 'image/png'
      fav.href = '/favicon.png'
      document.head.appendChild(fav)
    }
  }, [title, description])
}

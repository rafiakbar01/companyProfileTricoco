export type Lang = 'id' | 'en'
export type Bi = { id?: string | null; en?: string | null }

export interface Category { id: number; name: Bi; slug: string; description?: Bi | null; sort_order: number }
export interface Spec { id?: number; parameter: Bi; value: string; unit?: string | null }
export interface Customization { id?: number; text: Bi }
export interface ProductImage { id?: number; path: string; is_primary?: boolean }
export interface Packaging { id: number; name: Bi; material?: Bi | null; size?: string | null; dimension?: string | null; description?: Bi | null; image?: string | null }
export interface Certification { id: number; name: string; issuer?: string | null; number?: string | null; valid_until?: string | null; file?: string | null; logo?: string | null }
export interface Product {
  id: number
  product_category_id: number
  category?: Category
  name: Bi
  slug: string
  origin?: Bi | null
  summary?: Bi | null
  description?: Bi | null
  moq_value?: number | null
  moq_unit?: string | null
  moq_note?: Bi | null
  capacity_value?: number | null
  capacity_unit?: string | null
  capacity_period?: string | null
  lead_time?: Bi | null
  is_featured: boolean
  is_dummy: boolean
  status: 'draft' | 'published'
  specs: Spec[]
  customizations: Customization[]
  images: ProductImage[]
  packagings: Packaging[]
  certifications: Certification[]
  seo_title?: Bi | null
  seo_description?: Bi | null
}
export interface Banner { id: number; title?: Bi; subtitle?: Bi; image?: string | null; cta_label?: Bi; cta_link?: string | null }
export interface Destination { id: number; country: Bi; port?: string | null; incoterms?: string | null; notes?: Bi | null }
export interface PostCategory { id: number; name: Bi; slug: string }
export interface Post {
  id: number
  title: Bi
  slug: string
  excerpt?: Bi | null
  content?: Bi | null
  cover_image?: string | null
  published_at?: string | null
  category?: PostCategory | null
}
export interface GalleryItem { id: number; type: 'image' | 'video'; path?: string | null; caption?: Bi | null }
export interface Album { id: number; name: Bi; slug: string; items: GalleryItem[] }
export interface Paginated<T> { data: T[]; current_page: number; last_page: number; total: number }

export interface Settings {
  general: { site_name?: string; tagline?: Bi; logo?: string | null; favicon?: string | null } | null
  company: {
    headline?: Bi; intro?: Bi; vision?: Bi; mission?: Bi[]; history?: Bi; founded_year?: string; image?: string | null
    values?: { title: Bi; text: Bi }[]
  } | null
  capacity: {
    description?: Bi
    stats?: { label: Bi; value: string }[]
    lines?: { name: Bi; description: Bi }[]
    gallery?: { path: string }[]
  } | null
  packaging: { intro?: Bi; private_label?: Bi } | null
  moq: { note?: Bi; terms?: Bi[] } | null
  export: { description?: Bi; loading_port?: string; incoterms?: { name: string }[]; documents?: { title: Bi }[] } | null
  contact: {
    address?: Bi; email?: string; phone?: string; whatsapp?: string; hours?: Bi; map_embed?: string
    instagram?: string; facebook?: string; linkedin?: string; notify_email?: string
  } | null
}

export interface Inquiry {
  id: number
  name: string
  company?: string | null
  email: string
  phone?: string | null
  country?: string | null
  product?: { id: number; name: Bi } | null
  quantity?: string | null
  message: string
  status: 'new' | 'processing' | 'done'
  note?: string | null
  created_at: string
}

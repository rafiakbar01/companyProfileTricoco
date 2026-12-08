/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ReactNode } from 'react'
import { assetUrl } from '../lib/api'
import type { Field, Vals } from './fields/Field'
import { emptyValues } from './fields/Field'

const bi = (v: any) => v?.id || v?.en || ''

export const Badge = ({ children, tone = 'gray' }: { children: ReactNode; tone?: 'gray' | 'green' | 'gold' | 'yellow' | 'red' }) => {
  const c = { gray: 'bg-stone-200 text-stone-700', green: 'bg-green-100 text-green-800', gold: 'bg-amber-100 text-amber-800', yellow: 'bg-yellow-100 text-yellow-800', red: 'bg-red-100 text-red-800' }[tone]
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${c}`}>{children}</span>
}
const Thumb = ({ src }: { src?: string | null }) =>
  src ? <img src={assetUrl(src)} alt="" className="h-10 w-10 rounded object-cover" /> : <div className="h-10 w-10 rounded bg-burgundy-700/20" />

export interface Group { title: string; fields: Field[] }
export interface ResourceConfig {
  title: string
  singular: string
  columns: { label: string; render: (row: any) => ReactNode }[]
  groups: Group[]
  defaults?: () => Vals
  searchable?: boolean
}

const status = (r: any) => <Badge tone={r.status === 'published' ? 'green' : 'gray'}>{r.status === 'published' ? 'Published' : 'Draft'}</Badge>
const sort: Field = { name: 'sort_order', label: 'Urutan tampil', type: 'number', hint: 'Angka kecil tampil lebih dulu.' }
const slug: Field = { name: 'slug', label: 'Slug (URL)', type: 'text', hint: 'Kosongkan untuk dibuat otomatis dari nama.' }
const flat = (groups: Group[]) => groups.flatMap((g) => g.fields)
const make = (c: Omit<ResourceConfig, 'defaults'> & { defaults?: Vals }): ResourceConfig => ({
  ...c, defaults: () => ({ ...emptyValues(flat(c.groups)), sort_order: 0, ...(c.defaults ?? {}) }),
})

export const RESOURCES: Record<string, ResourceConfig> = {
  products: make({
    title: 'Produk', singular: 'Produk', searchable: true,
    columns: [
      { label: '', render: (r) => <Thumb src={r.images?.[0]?.path} /> },
      { label: 'Nama', render: (r) => <span className="font-medium">{bi(r.name)} {r.is_dummy && <Badge tone="yellow">Dummy</Badge>}</span> },
      { label: 'Kategori', render: (r) => bi(r.category?.name) },
      { label: 'Unggulan', render: (r) => (r.is_featured ? <Badge tone="gold">★</Badge> : '') },
      { label: 'Status', render: status },
    ],
    defaults: { status: 'draft', is_featured: false, is_dummy: false, product_category_id: '' },
    groups: [
      { title: 'Umum', fields: [
        { name: 'name', label: 'Nama produk', type: 'bi', required: true },
        slug,
        { name: 'product_category_id', label: 'Kategori', type: 'select', required: true, from: { resource: 'categories', labelKey: 'name', bi: true } },
        { name: 'origin', label: 'Origin (asal)', type: 'bi', hint: 'Mis. Sumatera, Indonesia' },
        { name: 'summary', label: 'Ringkasan', type: 'biarea', rows: 3 },
        { name: 'description', label: 'Deskripsi', type: 'biarea', rows: 6 },
        { name: 'images', label: 'Foto produk', type: 'images', hint: 'Foto pertama menjadi foto utama.' },
        { name: 'status', label: 'Status', type: 'select', required: true, options: [{ value: 'draft', label: 'Draft' }, { value: 'published', label: 'Published' }] },
        { name: 'is_featured', label: 'Tampilkan di beranda (unggulan)', type: 'switch' },
        { name: 'is_dummy', label: 'Tandai sebagai data dummy', type: 'switch' },
        sort,
      ] },
      { title: 'Spesifikasi & Pasokan', fields: [
        { name: 'specs', label: 'Specification', type: 'repeater', addLabel: '+ Tambah parameter', fields: [
          { name: 'parameter', label: 'Parameter', type: 'bi' },
          { name: 'value', label: 'Nilai', type: 'text' },
          { name: 'unit', label: 'Satuan', type: 'text' },
        ] },
        { name: 'moq_value', label: 'MOQ (jumlah)', type: 'number' },
        { name: 'moq_unit', label: 'MOQ (satuan)', type: 'text', hint: 'Mis. ton, kg, kontainer 20ft' },
        { name: 'moq_note', label: 'Catatan MOQ', type: 'bi' },
        { name: 'capacity_value', label: 'Capacity (jumlah)', type: 'number' },
        { name: 'capacity_unit', label: 'Capacity (satuan)', type: 'text' },
        { name: 'capacity_period', label: 'Capacity (periode)', type: 'select', options: [{ value: 'month', label: 'Per bulan' }, { value: 'year', label: 'Per tahun' }, { value: 'week', label: 'Per minggu' }] },
        { name: 'lead_time', label: 'Lead time', type: 'bi', hint: 'Mis. 14–21 hari kerja setelah PO' },
      ] },
      { title: 'Kemasan & Sertifikasi', fields: [
        { name: 'packaging_ids', label: 'Packaging', type: 'multi', from: { resource: 'packagings', labelKey: 'name', bi: true } },
        { name: 'certification_ids', label: 'Certification', type: 'multi', from: { resource: 'certifications', labelKey: 'name' } },
      ] },
      { title: 'Kustomisasi', fields: [
        { name: 'customizations', label: 'Available customization', type: 'repeater', addLabel: '+ Tambah opsi', fields: [{ name: 'text', label: 'Opsi', type: 'bi' }] },
      ] },
      { title: 'SEO', fields: [
        { name: 'seo_title', label: 'Meta title', type: 'bi' },
        { name: 'seo_description', label: 'Meta description', type: 'biarea', rows: 3 },
      ] },
    ],
  }),

  categories: make({
    title: 'Kategori Produk', singular: 'Kategori', searchable: true,
    columns: [{ label: 'Nama', render: (r) => bi(r.name) }, { label: 'Slug', render: (r) => r.slug }],
    groups: [{ title: 'Umum', fields: [
      { name: 'name', label: 'Nama', type: 'bi', required: true }, slug, { name: 'description', label: 'Deskripsi', type: 'biarea', rows: 3 }, sort,
    ] }],
  }),

  packagings: make({
    title: 'Kemasan', singular: 'Kemasan', searchable: true,
    columns: [
      { label: '', render: (r) => <Thumb src={r.image} /> },
      { label: 'Nama', render: (r) => bi(r.name) }, { label: 'Isi', render: (r) => r.size }, { label: 'Dimensi', render: (r) => r.dimension },
    ],
    groups: [{ title: 'Umum', fields: [
      { name: 'name', label: 'Nama kemasan', type: 'bi', required: true },
      { name: 'material', label: 'Material', type: 'bi' },
      { name: 'size', label: 'Isi / berat', type: 'text', hint: 'Mis. 10 kg' },
      { name: 'dimension', label: 'Dimensi', type: 'text', hint: 'Mis. 40 x 30 x 25 cm' },
      { name: 'description', label: 'Deskripsi', type: 'biarea', rows: 3 },
      { name: 'image', label: 'Foto', type: 'image' }, sort,
    ] }],
  }),

  certifications: make({
    title: 'Sertifikasi', singular: 'Sertifikasi', searchable: true,
    columns: [{ label: 'Nama', render: (r) => r.name }, { label: 'Penerbit', render: (r) => r.issuer }, { label: 'Nomor', render: (r) => r.number }, { label: 'Berlaku s/d', render: (r) => r.valid_until }],
    groups: [{ title: 'Umum', fields: [
      { name: 'name', label: 'Nama sertifikasi', type: 'text', required: true },
      { name: 'issuer', label: 'Penerbit', type: 'text' }, { name: 'number', label: 'Nomor', type: 'text' },
      { name: 'valid_until', label: 'Berlaku sampai', type: 'date' },
      { name: 'logo', label: 'Logo', type: 'image' }, { name: 'file', label: 'Berkas (PDF/gambar)', type: 'file' }, sort,
    ] }],
  }),

  destinations: make({
    title: 'Tujuan Ekspor', singular: 'Tujuan', searchable: true,
    columns: [{ label: 'Negara', render: (r) => bi(r.country) }, { label: 'Pelabuhan', render: (r) => r.port }, { label: 'Incoterms', render: (r) => r.incoterms }],
    groups: [{ title: 'Umum', fields: [
      { name: 'country', label: 'Negara', type: 'bi', required: true },
      { name: 'port', label: 'Pelabuhan tujuan', type: 'text' },
      { name: 'incoterms', label: 'Incoterms', type: 'text', hint: 'Mis. FOB, CIF' },
      { name: 'notes', label: 'Catatan', type: 'bi' }, sort,
    ] }],
  }),

  banners: make({
    title: 'Banner / Hero', singular: 'Banner',
    columns: [{ label: '', render: (r) => <Thumb src={r.image} /> }, { label: 'Judul', render: (r) => bi(r.title) }, { label: 'Aktif', render: (r) => (r.is_active ? <Badge tone="green">Aktif</Badge> : <Badge>Nonaktif</Badge>) }],
    defaults: { is_active: true },
    groups: [{ title: 'Umum', fields: [
      { name: 'title', label: 'Judul', type: 'bi', required: true }, { name: 'subtitle', label: 'Subjudul', type: 'biarea', rows: 3 },
      { name: 'image', label: 'Gambar latar', type: 'image' },
      { name: 'cta_label', label: 'Teks tombol', type: 'bi' },
      { name: 'cta_link', label: 'Link tombol', type: 'text', hint: 'Path internal (mis. /products) atau URL penuh.' },
      { name: 'is_active', label: 'Aktif', type: 'switch' }, sort,
    ] }],
  }),

  'post-categories': make({
    title: 'Kategori Blog', singular: 'Kategori', searchable: true,
    columns: [{ label: 'Nama', render: (r) => bi(r.name) }, { label: 'Slug', render: (r) => r.slug }],
    groups: [{ title: 'Umum', fields: [{ name: 'name', label: 'Nama', type: 'bi', required: true }, slug, sort] }],
  }),

  posts: make({
    title: 'Blog / News', singular: 'Artikel', searchable: true,
    columns: [
      { label: '', render: (r) => <Thumb src={r.cover_image} /> },
      { label: 'Judul', render: (r) => <span className="font-medium">{bi(r.title)}</span> },
      { label: 'Kategori', render: (r) => bi(r.category?.name) },
      { label: 'Terbit', render: (r) => (r.published_at ? String(r.published_at).slice(0, 10) : '') },
      { label: 'Status', render: status },
    ],
    defaults: { status: 'draft', post_category_id: null, published_at: null },
    groups: [{ title: 'Artikel', fields: [
      { name: 'title', label: 'Judul', type: 'bi', required: true }, slug,
      { name: 'post_category_id', label: 'Kategori', type: 'select', nullable: true, from: { resource: 'post-categories', labelKey: 'name', bi: true } },
      { name: 'cover_image', label: 'Gambar utama', type: 'image' },
      { name: 'excerpt', label: 'Ringkasan', type: 'biarea', rows: 3 },
      { name: 'content', label: 'Isi artikel', type: 'biarea', rows: 14, required: true, hint: 'Pisahkan paragraf dengan baris kosong. Awali "## " untuk subjudul dan "- " untuk daftar.' },
      { name: 'status', label: 'Status', type: 'select', required: true, options: [{ value: 'draft', label: 'Draft' }, { value: 'published', label: 'Published' }] },
      { name: 'published_at', label: 'Tanggal terbit', type: 'datetime', hint: 'Kosong = saat dipublikasikan. Tanggal di masa depan = terbit terjadwal.' },
    ] }],
  }),

  albums: make({
    title: 'Galeri', singular: 'Album', searchable: true,
    columns: [{ label: 'Nama', render: (r) => bi(r.name) }, { label: 'Jumlah item', render: (r) => r.items?.length ?? 0 }],
    groups: [{ title: 'Album', fields: [
      { name: 'name', label: 'Nama album', type: 'bi', required: true }, slug, sort,
      { name: 'items', label: 'Foto / video', type: 'repeater', addLabel: '+ Tambah item', fields: [
        { name: 'type', label: 'Tipe', type: 'select', required: true, options: [{ value: 'image', label: 'Foto' }, { value: 'video', label: 'Video (YouTube)' }] },
        { name: 'path', label: 'Foto / URL video', type: 'media', hint: 'Unggah foto, atau tempel URL YouTube bila tipe = Video.' },
        { name: 'caption', label: 'Keterangan', type: 'bi' },
      ] },
    ] }],
    defaults: {},
  }),
}

/** Konfigurasi form pengaturan situs (dokumen JSON per key). */
export const SETTINGS: Record<string, { title: string; fields: Field[] }> = {
  general: { title: 'Pengaturan Umum', fields: [
    { name: 'site_name', label: 'Nama perusahaan / situs', type: 'text', required: true },
    { name: 'tagline', label: 'Tagline', type: 'bi' },
    { name: 'logo', label: 'Logo', type: 'image' }, { name: 'favicon', label: 'Favicon', type: 'image' },
  ] },
  company: { title: 'Company Profile (Visi & Misi)', fields: [
    { name: 'headline', label: 'Judul utama', type: 'bi' },
    { name: 'intro', label: 'Perkenalan perusahaan', type: 'biarea', rows: 8 },
    { name: 'image', label: 'Foto perusahaan / pabrik', type: 'image' },
    { name: 'founded_year', label: 'Tahun berdiri', type: 'text' },
    { name: 'vision', label: 'Visi', type: 'biarea', rows: 3 },
    { name: 'mission', label: 'Misi', type: 'bilist' },
    { name: 'history', label: 'Perjalanan perusahaan', type: 'biarea', rows: 5 },
    { name: 'values', label: 'Nilai perusahaan', type: 'repeater', addLabel: '+ Tambah nilai', fields: [
      { name: 'title', label: 'Judul', type: 'bi' }, { name: 'text', label: 'Deskripsi', type: 'biarea', rows: 2 },
    ] },
  ] },
  capacity: { title: 'Production Capacity', fields: [
    { name: 'description', label: 'Deskripsi', type: 'biarea', rows: 4 },
    { name: 'stats', label: 'Angka statistik', type: 'repeater', addLabel: '+ Tambah statistik', fields: [
      { name: 'label', label: 'Label', type: 'bi' }, { name: 'value', label: 'Nilai', type: 'text', hint: 'Mis. 500 Ton, 6, 20+' },
    ] },
    { name: 'lines', label: 'Lini produksi / fasilitas', type: 'repeater', addLabel: '+ Tambah lini', fields: [
      { name: 'name', label: 'Nama', type: 'bi' }, { name: 'description', label: 'Deskripsi', type: 'bi' },
    ] },
    { name: 'gallery', label: 'Foto fasilitas', type: 'images' },
  ] },
  packaging: { title: 'Teks Halaman Kemasan', fields: [
    { name: 'intro', label: 'Pengantar', type: 'biarea', rows: 3 }, { name: 'private_label', label: 'Private label / custom packaging', type: 'biarea', rows: 3 },
  ] },
  moq: { title: 'MOQ', fields: [
    { name: 'note', label: 'Ketentuan umum MOQ', type: 'biarea', rows: 3 },
    { name: 'terms', label: 'Syarat & ketentuan', type: 'bilist' },
  ] },
  export: { title: 'Export Capability', fields: [
    { name: 'description', label: 'Deskripsi', type: 'biarea', rows: 4 },
    { name: 'loading_port', label: 'Pelabuhan muat', type: 'text' },
    { name: 'incoterms', label: 'Incoterms yang dilayani', type: 'repeater', addLabel: '+ Tambah', fields: [{ name: 'name', label: 'Incoterm', type: 'text' }] },
    { name: 'documents', label: 'Dokumen ekspor', type: 'repeater', addLabel: '+ Tambah dokumen', fields: [{ name: 'title', label: 'Dokumen', type: 'bi' }] },
  ] },
  contact: { title: 'Kontak', fields: [
    { name: 'address', label: 'Alamat', type: 'biarea', rows: 3 },
    { name: 'email', label: 'Email', type: 'text' }, { name: 'phone', label: 'Telepon', type: 'text' },
    { name: 'whatsapp', label: 'WhatsApp', type: 'text', hint: 'Format internasional tanpa +, mis. 6281234567890' },
    { name: 'hours', label: 'Jam kerja', type: 'bi' },
    { name: 'map_embed', label: 'URL embed peta', type: 'text', hint: 'Isi dengan nilai src dari Google Maps → Share → Embed a map.' },
    { name: 'instagram', label: 'Instagram (URL)', type: 'text' }, { name: 'facebook', label: 'Facebook (URL)', type: 'text' }, { name: 'linkedin', label: 'LinkedIn (URL)', type: 'text' },
    { name: 'notify_email', label: 'Email penerima notifikasi inquiry', type: 'text', hint: 'Kosong = pakai email kontak di atas.' },
  ] },
}

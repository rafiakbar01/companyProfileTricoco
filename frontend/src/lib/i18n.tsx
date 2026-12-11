import { createContext, useContext, type ReactNode } from 'react'
import type { Lang } from '../types'

const dict = {
  id: {
    'nav.home': 'Beranda', 'nav.about': 'Tentang Kami', 'nav.products': 'Produk', 'nav.specs': 'Spesifikasi',
    'nav.capacity': 'Kapasitas', 'nav.packaging': 'Kemasan', 'nav.moq': 'MOQ', 'nav.export': 'Ekspor',
    'nav.blog': 'Blog & News', 'nav.gallery': 'Galeri', 'nav.contact': 'Kontak', 'nav.more': 'Lainnya',
    'cta.quote': 'Request Quote', 'cta.viewProducts': 'Lihat Produk', 'cta.viewDetail': 'Lihat Detail', 'cta.readMore': 'Baca Selengkapnya',
    'cta.contact': 'Hubungi Kami', 'cta.viewAll': 'Lihat Semua', 'cta.send': 'Kirim Pesan', 'cta.backToList': 'Kembali',
    'home.featured': 'Produk Unggulan', 'home.latest': 'Berita Terbaru', 'home.exportTitle': 'Jangkauan Ekspor',
    'home.ctaTitle': 'Siap bekerja sama dengan kami?', 'home.ctaText': 'Ceritakan kebutuhan Anda dan tim kami akan menyiapkan penawaran.',
    'about.title': 'Tentang Kami', 'about.vision': 'Visi', 'about.mission': 'Misi', 'about.history': 'Perjalanan Kami', 'about.values': 'Nilai Perusahaan',
    'products.title': 'Produk Kami', 'products.all': 'Semua', 'products.search': 'Cari produk…', 'products.empty': 'Produk tidak ditemukan.',
    'product.origin': 'Asal', 'product.moq': 'MOQ', 'product.capacity': 'Kapasitas', 'product.leadTime': 'Lead Time',
    'product.spec': 'Spesifikasi', 'product.packaging': 'Kemasan', 'product.cert': 'Sertifikasi', 'product.custom': 'Kustomisasi',
    'product.related': 'Produk Terkait', 'product.notFound': 'Produk tidak ditemukan.', 'product.perMonth': '/ bulan',
    'specs.title': 'Spesifikasi Produk', 'specs.intro': 'Bandingkan spesifikasi teknis seluruh produk kami.', 'specs.parameter': 'Parameter',
    'capacity.title': 'Kapasitas Produksi', 'capacity.lines': 'Lini & Fasilitas', 'capacity.gallery': 'Fasilitas Kami',
    'packaging.title': 'Kemasan', 'packaging.privateLabel': 'Private Label', 'packaging.size': 'Isi', 'packaging.dimension': 'Dimensi', 'packaging.material': 'Material',
    'moq.title': 'Minimum Order Quantity', 'moq.terms': 'Ketentuan', 'moq.perProduct': 'MOQ per Produk', 'moq.product': 'Produk',
    'export.title': 'Kemampuan Ekspor', 'export.destinations': 'Negara Tujuan', 'export.country': 'Negara', 'export.port': 'Pelabuhan Tujuan',
    'export.incoterms': 'Incoterms', 'export.documents': 'Dokumen Ekspor', 'export.loadingPort': 'Pelabuhan Muat', 'export.certs': 'Sertifikasi & Legalitas',
    'blog.title': 'Blog & News', 'blog.search': 'Cari artikel…', 'blog.empty': 'Belum ada artikel.', 'blog.prev': 'Sebelumnya', 'blog.next': 'Berikutnya', 'blog.related': 'Artikel Terkait',
    'gallery.title': 'Galeri', 'gallery.empty': 'Belum ada foto.',
    'contact.title': 'Kontak', 'contact.subtitle': 'Hubungi tim kami untuk konsultasi spesifikasi, permintaan sampel, atau penawaran harga ekspor.',
    'contact.info': 'Informasi Kontak', 'contact.address': 'Alamat', 'contact.email': 'Email', 'contact.phone': 'Telepon',
    'contact.hours': 'Jam Kerja', 'contact.directChat': 'Chat Langsung', 'contact.social': 'Media Sosial', 'contact.mapTitle': 'Lokasi Pabrik / Kantor',
    'form.title': 'Kirim Inquiry', 'form.subtitle': 'Silakan lengkapi formulir di bawah ini untuk mengajukan penawaran atau informasi produk.',
    'form.name': 'Nama', 'form.company': 'Perusahaan', 'form.email': 'Email', 'form.phone': 'Telepon / WhatsApp',
    'form.country': 'Negara', 'form.product': 'Produk diminati', 'form.quantity': 'Jumlah (mis. 20 ton)', 'form.message': 'Pesan',
    'form.select': '— Pilih produk —', 'form.successTitle': 'Terima Kasih!', 'form.success': 'Terima kasih! Pesan Anda sudah kami terima dan akan segera kami balas.',
    'form.sendAnother': 'Kirim Pesan Lain', 'form.error': 'Gagal mengirim formulir. Silakan periksa kembali data Anda.', 'form.sending': 'Mengirim…',
    'footer.links': 'Tautan Cepat', 'footer.products': 'Produk', 'footer.contact': 'Kontak', 'footer.rights': 'Hak cipta dilindungi.',
    'common.loading': 'Memuat…', 'common.error': 'Gagal memuat data.', 'common.notFound': 'Halaman tidak ditemukan.', 'common.home': 'Kembali ke Beranda',
    'common.dummyNote': 'Data contoh',
  },
  en: {
    'nav.home': 'Home', 'nav.about': 'About Us', 'nav.products': 'Products', 'nav.specs': 'Specifications',
    'nav.capacity': 'Capacity', 'nav.packaging': 'Packaging', 'nav.moq': 'MOQ', 'nav.export': 'Export',
    'nav.blog': 'Blog & News', 'nav.gallery': 'Gallery', 'nav.contact': 'Contact', 'nav.more': 'More',
    'cta.quote': 'Request Quote', 'cta.viewProducts': 'View Products', 'cta.viewDetail': 'View Details', 'cta.readMore': 'Read More',
    'cta.contact': 'Contact Us', 'cta.viewAll': 'View All', 'cta.send': 'Send Message', 'cta.backToList': 'Back',
    'home.featured': 'Featured Products', 'home.latest': 'Latest News', 'home.exportTitle': 'Export Reach',
    'home.ctaTitle': 'Ready to work with us?', 'home.ctaText': 'Tell us what you need and our team will prepare a quotation.',
    'about.title': 'About Us', 'about.vision': 'Vision', 'about.mission': 'Mission', 'about.history': 'Our Journey', 'about.values': 'Our Values',
    'products.title': 'Our Products', 'products.all': 'All', 'products.search': 'Search products…', 'products.empty': 'No products found.',
    'product.origin': 'Origin', 'product.moq': 'MOQ', 'product.capacity': 'Capacity', 'product.leadTime': 'Lead Time',
    'product.spec': 'Specification', 'product.packaging': 'Packaging', 'product.cert': 'Certification', 'product.custom': 'Customization',
    'product.related': 'Related Products', 'product.notFound': 'Product not found.', 'product.perMonth': '/ month',
    'specs.title': 'Product Specifications', 'specs.intro': 'Compare the technical specifications of all our products.', 'specs.parameter': 'Parameter',
    'capacity.title': 'Production Capacity', 'capacity.lines': 'Lines & Facilities', 'capacity.gallery': 'Our Facilities',
    'packaging.title': 'Packaging', 'packaging.privateLabel': 'Private Label', 'packaging.size': 'Content', 'packaging.dimension': 'Dimension', 'packaging.material': 'Material',
    'moq.title': 'Minimum Order Quantity', 'moq.terms': 'Terms', 'moq.perProduct': 'MOQ per Product', 'moq.product': 'Product',
    'export.title': 'Export Capability', 'export.destinations': 'Destination Countries', 'export.country': 'Country', 'export.port': 'Destination Port',
    'export.incoterms': 'Incoterms', 'export.documents': 'Export Documents', 'export.loadingPort': 'Loading Port', 'export.certs': 'Certifications & Legality',
    'blog.title': 'Blog & News', 'blog.search': 'Search articles…', 'blog.empty': 'No articles yet.', 'blog.prev': 'Previous', 'blog.next': 'Next', 'blog.related': 'Related Articles',
    'gallery.title': 'Gallery', 'gallery.empty': 'No photos yet.',
    'contact.title': 'Contact', 'contact.subtitle': 'Contact our team for specification consultation, sample requests, or export price quotations.',
    'contact.info': 'Contact Information', 'contact.address': 'Address', 'contact.email': 'Email', 'contact.phone': 'Phone',
    'contact.hours': 'Working Hours', 'contact.directChat': 'Direct Chat', 'contact.social': 'Social Media', 'contact.mapTitle': 'Factory / Office Location',
    'form.title': 'Send an Inquiry', 'form.subtitle': 'Please complete the form below to request a quotation or product information.',
    'form.name': 'Name', 'form.company': 'Company', 'form.email': 'Email', 'form.phone': 'Phone / WhatsApp',
    'form.country': 'Country', 'form.product': 'Product of interest', 'form.quantity': 'Quantity (e.g. 20 tons)', 'form.message': 'Message',
    'form.select': '— Select a product —', 'form.successTitle': 'Thank You!', 'form.success': 'Thank you! We have received your message and will reply shortly.',
    'form.sendAnother': 'Send Another Message', 'form.error': 'Failed to send. Please check your input and try again.', 'form.sending': 'Sending…',
    'footer.links': 'Quick Links', 'footer.products': 'Products', 'footer.contact': 'Contact', 'footer.rights': 'All rights reserved.',
    'common.loading': 'Loading…', 'common.error': 'Failed to load data.', 'common.notFound': 'Page not found.', 'common.home': 'Back to Home',
    'common.dummyNote': 'Sample data',
  },
} as const

export type StrKey = keyof (typeof dict)['id']

interface LangCtx {
  lang: Lang
  t: (k: StrKey) => string
  /** Prefix path dengan bahasa aktif: to('/products') -> '/id/products' */
  to: (path: string) => string
}
const Ctx = createContext<LangCtx>({ lang: 'en', t: (k) => k, to: (p) => p })

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value: LangCtx = {
    lang,
    t: (k) => dict[lang][k] ?? k,
    to: (p) => `/${lang}${p === '/' ? '' : p}`,
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)

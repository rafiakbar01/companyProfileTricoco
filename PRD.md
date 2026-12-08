# PRD — Sistem Company Profile "Briket Company"

| Item | Detail |
|---|---|
| Versi | 1.1 (Draft — pertanyaan terbuka sudah dijawab) |
| Tanggal | 1 November 2026 |
| Nama produk | Briket Company Profile (nama perusahaan sementara) |
| Tipe | Website company profile publik + Admin Panel (CMS) |
| Referensi desain | `design.md` |

---

## 1. Ringkasan

Briket Company membutuhkan website company profile berorientasi **B2B dan ekspor** yang menampilkan profil perusahaan, katalog produk briket, kapasitas produksi, kemampuan ekspor, dan kontak. Seluruh konten dikelola melalui **admin panel** sehingga tim internal dapat memperbarui tanpa bantuan developer.

## 2. Latar Belakang & Masalah

- Calon buyer (terutama luar negeri) perlu informasi cepat dan kredibel: spesifikasi, MOQ, kemasan, kapasitas, lead time, sertifikasi.
- Informasi yang tersebar (brosur PDF, chat, email) sulit dijaga konsistensinya.
- Perusahaan butuh satu sumber kebenaran yang mudah diperbarui dan profesional.

## 3. Tujuan & Metrik Keberhasilan

| Tujuan | Metrik |
|---|---|
| Membangun kredibilitas perusahaan | Seluruh 8 bagian konten tampil lengkap dan konsisten |
| Menghasilkan lead B2B | Jumlah inquiry masuk per bulan |
| Memudahkan update konten | Admin dapat mengubah konten tanpa developer (100% konten dinamis) |
| Performa baik | Lighthouse Performance ≥ 85 (mobile), LCP < 2,5 dtk |
| Mudah ditemukan | Skor SEO ≥ 90, sitemap & meta tag terisi |

## 4. Target Pengguna

| Persona | Kebutuhan |
|---|---|
| **Buyer / Importir** | Melihat spesifikasi, MOQ, kemasan, lead time, sertifikasi; mengajukan inquiry |
| **Distributor / Partner** | Memahami kapasitas dan kemampuan ekspor |
| **Admin / Staff Marketing** | Mengelola produk dan konten, melihat inquiry |
| **Super Admin** | Mengelola user admin, pengaturan situs |

## 5. Ruang Lingkup

### 5.1 In Scope (MVP)
1. Website publik dengan 8 bagian konten.
2. Katalog produk dengan halaman detail (awalnya 2 kategori: **Shisha** dan **BBQ**).
3. Halaman tambahan: **Blog/News** dan **Galeri**.
4. Form inquiry/kontak + penyimpanan pesan di admin.
5. Admin panel untuk mengelola semua konten (**1 admin**).
6. **Dua bahasa (ID / EN)** sejak awal.
7. SEO dasar, responsif, dan analitik dasar.
8. **Data dummy** (produk, foto, spesifikasi, sertifikasi) untuk development; diganti data asli setelah tersedia.

### 5.2 Out of Scope (MVP)
- Transaksi / keranjang / pembayaran online.
- Portal login buyer.
- Integrasi ERP / inventori.
- Live chat (opsional fase berikutnya, kecuali tombol WhatsApp).

## 6. Struktur Website (Publik)

```
Home
├── Tentang Kami (Company Introduction: Visi & Misi)
├── Produk (Katalog)
│   └── Detail Produk (Product Catalog Detail)
├── Spesifikasi Produk (Product Specification)
├── Kapasitas Produksi (Production Capacity)
├── Kemasan (Packaging)
├── MOQ
├── Kemampuan Ekspor (Export Capability)
├── Blog / News (daftar + detail artikel)
├── Galeri (foto, opsional video)
└── Kontak (Contact + Form Inquiry)
```

## 7. Kebutuhan Fungsional — Website Publik

### FR-01 Company Introduction (Visi & Misi)
- Profil singkat perusahaan, sejarah/tahun berdiri, nilai perusahaan.
- Visi (teks), Misi (daftar poin).
- Gambar/foto perusahaan atau pabrik.

### FR-02 Product
- Daftar produk dalam grid kartu: foto, nama, ringkasan singkat.
- Filter berdasarkan kategori dan pencarian nama.
- Klik kartu membuka halaman detail produk.

### FR-03 Product Specification
- Tabel spesifikasi teknis per produk (mis. kadar air, kadar abu, nilai kalori, ukuran, waktu bakar).
- Dapat ditampilkan sebagai tab/seksi di detail produk dan sebagai halaman ringkasan perbandingan antar produk.
- Opsi unduh brosur/spec sheet (PDF) bila diunggah admin.

### FR-04 Production Capacity
- Kapasitas total per bulan/tahun, jumlah lini produksi, fasilitas.
- Visual angka (stat counter) + galeri foto pabrik.

### FR-05 Packaging
- Daftar jenis kemasan (tipe, berat/isi, material, dimensi, foto).
- Opsi private label / custom packaging bila tersedia.

### FR-06 MOQ
- Ketentuan MOQ umum dan per produk.
- Keterangan satuan (kg, ton, kontainer 20ft/40ft) dan catatan khusus.

### FR-07 Export Capability
- Negara tujuan ekspor (daftar/peta sederhana), pelabuhan muat, incoterms yang dilayani.
- Dokumen ekspor yang disediakan (COO, Phyto, Fumigasi, dsb. — sesuai input admin).
- Sertifikasi dan legalitas ekspor.

### FR-08 Contact
- Alamat, email, telepon, WhatsApp, jam kerja, peta (embed).
- Form inquiry: nama, perusahaan, email, negara, telepon, produk diminati, jumlah, pesan.
- Proteksi spam (honeypot / reCAPTCHA) dan notifikasi email ke admin.

### FR-10 Blog / News
- Daftar artikel (kartu: gambar, judul, tanggal, ringkasan, kategori) dengan pagination.
- Halaman detail artikel: judul, tanggal, gambar utama, isi (rich text), tombol bagikan, artikel terkait.
- Kategori artikel (mis. News, Industry Insight, Company Update) dan pencarian sederhana.
- Konten tersedia dalam ID dan EN.

### FR-11 Galeri
- Grid foto dengan lightbox (klik untuk memperbesar, navigasi next/prev).
- Pengelompokan album/kategori (mis. Pabrik, Produk, Pengemasan, Pengiriman).
- Dukungan video (tautan YouTube) sebagai opsional.

### FR-09 Detail Produk (Product Catalog)

Setiap produk memiliki field berikut:

| Field | Tipe | Keterangan |
|---|---|---|
| Product name | Teks (multi-bahasa) | Wajib |
| Origin | Teks | Asal produk/bahan baku (mis. daerah/negara) |
| Specification | Tabel key–value (repeater) | Parameter, nilai, satuan |
| MOQ | Angka + satuan + catatan | Per produk |
| Packaging | Relasi ke master kemasan (multi) | Pilih dari data Packaging |
| Capacity | Angka + satuan + periode | Kapasitas pasokan produk ini |
| Lead time | Teks / rentang hari | Mis. "14–21 hari kerja setelah PO" |
| Certification | Relasi ke master sertifikasi (multi) | Logo/nomor/berkas |
| Available customization | Daftar poin (repeater) | Mis. ukuran, bentuk, logo, kemasan |
| Foto/galeri | Multi-gambar | Minimal 1 gambar utama |
| Kategori, slug, status | Meta | Draft/Published |

Tombol **"Request Quote"** pada detail produk membuka form inquiry dengan produk terpilih otomatis.

## 8. Kebutuhan Fungsional — Admin Panel

### AD-01 Autentikasi & Peran
- Login email + password, reset password.
- **Hanya 1 akun admin** dengan akses penuh. Tidak ada manajemen peran/multi-user pada MVP (struktur tabel `users` tetap disiapkan agar bisa dikembangkan nanti).
- Registrasi publik dinonaktifkan; akun admin dibuat lewat seeder/CLI.

### AD-02 Dashboard
- Ringkasan: jumlah produk, inquiry baru, inquiry 30 hari terakhir, aktivitas terakhir.

### AD-03 Manajemen Konten

| Modul | Fungsi |
|---|---|
| Company Profile | Edit intro, visi, misi, sejarah, foto, nilai |
| Produk | CRUD produk + semua field FR-09, urutan tampil, status draft/publish |
| Kategori Produk | CRUD kategori |
| Spesifikasi | Dikelola di dalam produk (repeater) + template spesifikasi |
| Kapasitas Produksi | Edit statistik, lini produksi, galeri fasilitas |
| Kemasan | CRUD master kemasan |
| MOQ | Edit ketentuan umum; MOQ per produk di modul Produk |
| Kemampuan Ekspor | CRUD negara tujuan, pelabuhan, incoterms, dokumen |
| Sertifikasi | CRUD master sertifikasi (nama, penerbit, nomor, masa berlaku, berkas) |
| Kontak & Pengaturan | Alamat, email, telepon, WhatsApp, sosial media, peta, logo, favicon |
| Blog / News | CRUD artikel, kategori, gambar utama, draft/publish, jadwal terbit (opsional), ID/EN |
| Galeri | CRUD album dan foto (unggah banyak sekaligus), urutan tampil, tautan video |
| Banner/Hero | Kelola slide hero beranda |
| Media Library | Unggah, kelola, dan pakai ulang gambar/PDF |

### AD-04 Inquiry Management
- Daftar inquiry (filter status: Baru / Diproses / Selesai), detail, catatan internal.
- Ekspor CSV.
- Notifikasi email saat inquiry baru.

### AD-05 Multi-bahasa
- Setiap field konten publik memiliki tab ID dan EN.
- Bahasa default dapat dipilih di pengaturan.

### AD-06 SEO
- Meta title, description, dan OG image per halaman/produk.
- Slug otomatis dan dapat diubah.

### AD-07 Audit Ringan
- Mencatat siapa mengubah apa dan kapan (minimal untuk modul Produk dan Pengaturan).

## 9. Model Data (Garis Besar)

| Entitas | Atribut Utama |
|---|---|
| `users` | id, name, email, password, role |
| `site_settings` | key, value (alamat, kontak, sosmed, logo) |
| `company_profile` | intro, vision, misson (list), history, image (multi-bahasa) |
| `product_categories` | id, name, slug |
| `products` | id, category_id, name, slug, origin, moq_value, moq_unit, moq_note, capacity_value, capacity_unit, capacity_period, lead_time, status, sort_order |
| `product_specs` | id, product_id, parameter, value, unit |
| `product_customizations` | id, product_id, text |
| `product_images` | id, product_id, path, is_primary |
| `packagings` | id, name, material, weight/volume, dimension, image |
| `product_packaging` | product_id, packaging_id |
| `certifications` | id, name, issuer, number, valid_until, file, logo |
| `product_certification` | product_id, certification_id |
| `production_capacity` | stats (total/bulan, lini, fasilitas), gallery |
| `export_destinations` | id, country, port, notes |
| `export_terms` | incoterms, documents (list) |
| `inquiries` | id, name, company, email, phone, country, product_id, quantity, message, status, note |
| `banners` | id, title, subtitle, image, cta_link, sort_order |
| `post_categories` | id, name, slug |
| `posts` | id, category_id, title, slug, excerpt, content, cover_image, status, published_at (multi-bahasa) |
| `gallery_albums` | id, name, slug, sort_order |
| `gallery_items` | id, album_id, type (image/video), path/url, caption, sort_order |

> Field multi-bahasa disimpan sebagai kolom terjemahan (ID/EN).

## 10. Kebutuhan Non-Fungsional

| Aspek | Kebutuhan |
|---|---|
| Performa | LCP < 2,5 dtk; gambar dioptimasi (WebP, lazy load) |
| Responsif | Mobile-first: 360px – 1440px+ |
| Keamanan | HTTPS, hash password, proteksi CSRF/XSS/SQL injection, rate-limit form, validasi unggahan file |
| Aksesibilitas | Target WCAG 2.1 AA (kontras, fokus keyboard, alt text) |
| SEO | Meta tag, sitemap.xml, robots.txt, structured data Organization & Product |
| Kompatibilitas | Chrome, Safari, Firefox, Edge versi terbaru |
| Backup | Backup database dan media terjadwal |
| Skalabilitas | Mendukung penambahan produk tanpa perubahan kode |

## 11. Rekomendasi Teknologi (Dapat Disesuaikan)

- **Environment:** development **lokal** (domain & hosting menyusul). Gunakan konfigurasi `.env` agar mudah dipindah ke server nanti.
- **Backend/Admin:** Laravel + panel admin (mis. Filament) *atau* CMS headless.
- **Frontend:** Blade + Tailwind CSS *atau* Next.js.
- **Database:** MySQL/PostgreSQL.
- **Penyimpanan media:** disk lokal atau S3-compatible.
- **Email:** SMTP untuk notifikasi inquiry.

## 12. Alur Pengguna Utama

1. Buyer membuka beranda → melihat intro & kredibilitas.
2. Masuk ke Produk → memilih produk → membaca spesifikasi, MOQ, kemasan, lead time, sertifikasi.
3. Klik **Request Quote** → mengisi form → inquiry tersimpan dan email terkirim ke admin.
4. Admin menerima notifikasi → menindaklanjuti dan mengubah status inquiry.

## 13. Rencana Rilis

| Fase | Cakupan | Estimasi |
|---|---|---|
| 0 — Discovery | Siapkan data dummy & aset sementara; nama final dan domain menyusul | 1 minggu |
| 1 — Desain | UI sesuai `design.md`, persetujuan | 1–2 minggu |
| 2 — Build Admin & Data | Autentikasi, modul konten, produk, inquiry | 2–3 minggu |
| 3 — Build Website | Semua halaman publik (termasuk Blog/News & Galeri), multi-bahasa, SEO | 2–3 minggu |
| 4 — QA | Pengujian di lokal, optimasi | 1 minggu |
| 5 — Deploy (menyusul) | Pemilihan domain & hosting, penggantian data dummy dengan data asli, go-live | Setelah aset & hosting siap |

## 14. Risiko & Asumsi

| Risiko / Asumsi | Mitigasi |
|---|---|
| Konten (foto, spesifikasi, sertifikat) belum siap | Pakai data dummy; semua konten dikelola dari admin sehingga mudah diganti |
| Nama perusahaan masih sementara | Nama/logo disimpan sebagai pengaturan, mudah diganti |
| Terjemahan ID/EN harus lengkap | Semua field konten publik wajib ada dua bahasa; fallback ke bahasa default bila kosong |
| Data dummy ikut terpublikasi saat go-live | Tandai data dummy dan sediakan checklist penggantian sebelum deploy |
| Spam pada form inquiry | Honeypot + reCAPTCHA + rate limit |

## 15. Keputusan (Jawaban Pertanyaan Terbuka)

| # | Pertanyaan | Keputusan |
|---|---|---|
| 1 | Perlu 2 bahasa? | **Ya**, ID dan EN sejak awal |
| 2 | Jenis briket & jumlah produk awal | **Shisha** dan **BBQ** (sementara). Kategori mengikuti kedua jenis ini; jumlah produk dummy awal 4–6 (mis. 2–3 per kategori) |
| 3 | Logo, foto produk, sertifikasi | **Dummy dulu**; akan diunggah ulang bila data asli sudah ada |
| 4 | Halaman tambahan | **Blog/News** dan **Galeri** masuk MVP |
| 5 | Domain & hosting | **Ditunda**; sementara development lokal |
| 6 | Jumlah admin | **1 admin** saja |

### Pertanyaan yang masih terbuka
1. Nama perusahaan final dan logo.
2. Email penerima notifikasi inquiry (bila berbeda dari email admin).
3. Apakah galeri perlu video, atau cukup foto?
4. Kebutuhan konten Blog/News: siapa yang menulis dan seberapa sering terbit?

---

## 16. Kriteria Penerimaan (MVP)

- [ ] Kedelapan bagian konten tampil dan dapat diedit dari admin.
- [ ] Halaman Blog/News dan Galeri berfungsi dan dapat dikelola dari admin.
- [ ] Seluruh konten publik tersedia dalam ID dan EN, dengan pemilih bahasa yang berfungsi.
- [ ] Data dummy produk Shisha dan BBQ tersedia untuk pengujian.
- [ ] Aplikasi berjalan di lingkungan lokal dengan 1 akun admin.
- [ ] Setiap produk menampilkan 9 field katalog yang diminta.
- [ ] Form inquiry tersimpan di admin dan mengirim notifikasi email.
- [ ] Tampilan sesuai `design.md` dan responsif di mobile & desktop.
- [ ] Draft/Publish berfungsi; konten draft tidak tampil di publik.
- [ ] SEO dasar dan performa memenuhi target.

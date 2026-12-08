# design.md — Briket Company

Panduan desain untuk website company profile dan admin panel Briket Company.
Karakter brand: **premium, kokoh, hangat, terpercaya** — kesan industri berkelas untuk buyer B2B & ekspor.

---

## 1. Prinsip Desain

1. **Warm paper & industrial** — kanvas kertas hangat (`#F4F1EA`), kartu putih, tinta gelap, aksen ember; panel hero/footer tetap gelap sebagai jangkar.
2. **Ember hemat pakai** — ember hanya untuk penekanan (CTA, garis, label, angka penting).
3. **Informasi dulu** — buyer B2B butuh data jelas: tabel hairline, hierarki kuat, label mono.
4. **Lega** — whitespace besar, tanpa ornamen dekoratif (tanpa blob/gradient ramai).
5. **Konsisten** — semua komponen memakai token yang sama; sudut lembut terkendali (4–8px).

---

## 2. Warna

### 2.1 Palet Inti

| Token | Hex | Peran |
|---|---|---|
| `--ink` | `#F4F1EA` | Latar utama halaman (kertas hangat) |
| `--surface-2` | `#FFFFFF` | Kartu, panel |
| `--ember` | `#C2410C` | Fill CTA, garis aktif |
| `--ember-bright` | `#B23A0C` | Teks & ikon aksen di latar terang (`gold-700`) |
| `--ivory` | `#1C1A17` | Teks utama (tinta) |

### 2.2 Turunan (Tint & Shade)

| Token | Hex | Penggunaan |
|---|---|---|
| `--surface-1` | `#EFEBE3` | Seksi alternatif, tabel header |
| `--surface-3` | `#E9E3D8` | Input, hover, permukaan bertingkat |
| `--ember-300` | `#F4A37A` | Teks aksen di atas panel gelap |
| `--ember-600` | `#9A3412` | Pressed state |
| `--ivory-muted` | `#5F5A52` | Teks sekunder pada latar terang |
| `--line` | `rgba(28,26,23,0.12)` | Garis hairline |
| `--panel-dark` | `#1C1A17` | Hero foto, footer, lightbox |

### 2.3 Warna Fungsional

| Token | Hex | Penggunaan |
|---|---|---|
| `--success` | `#2E7D5B` | Berhasil, status Selesai |
| `--warning` | `#B45309` | Peringatan, status Diproses |
| `--danger` | `#DC2626` | Error, hapus |
| `--info` | `#2563EB` | Informasi |

### 2.4 Aturan Pemakaian

- Komposisi kasar: **paper 85% · white 10% · ember 4% · panel gelap 1%**.
- Teks utama memakai `--ivory` (`#1C1A17`), bukan hitam murni.
- Ember murni (`#C2410C`) untuk *fill*; teks aksen kecil memakai `--ember-bright` (`#B23A0C`) agar kontras ≥ 4,5:1 di latar terang.
- Teks di atas tombol ember memakai `#FFFFFF`.
- Hero foto, footer, dan lightbox memakai panel gelap `#1C1A17` dengan teks `#FFFFFF` eksplisit (bukan token ivory).
- Garis pemisah memakai `--line` (hairline 1px), bukan border tebal.

### 2.5 CSS Variables

```css
:root {
  --ink: #F4F1EA;
  --surface-1: #EFEBE3;
  --surface-2: #FFFFFF;
  --surface-3: #E9E3D8;

  --ember: #C2410C;
  --ember-bright: #B23A0C;
  --ember-300: #F4A37A;
  --ember-600: #9A3412;

  --ivory: #1C1A17;
  --ivory-muted: #5F5A52;
  --line: rgba(28, 26, 23, 0.12);
  --panel-dark: #1C1A17;

  --success: #2E7D5B;
  --warning: #B45309;
  --danger: #DC2626;
  --info: #2563EB;
}
```

### 2.6 Tailwind

```js
theme: {
  extend: {
    colors: {
      ink: '#F4F1EA',
      surface: { 1: '#EFEBE3', 2: '#FFFFFF', 3: '#E9E3D8' },
      ember: { 300: '#F4A37A', DEFAULT: '#C2410C', 500: '#C2410C', 600: '#9A3412', 700: '#B23A0C' },
      gold: { 300: '#F4A37A', DEFAULT: '#C2410C', 500: '#C2410C', 600: '#9A3412', 700: '#B23A0C' },
      ivory: { DEFAULT: '#1C1A17', muted: '#5F5A52' },
    },
    fontFamily: {
      display: ['Archivo', 'Inter', 'system-ui', 'sans-serif'],
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
    },
    borderColor: { line: 'rgba(28, 26, 23, 0.12)' },
    borderRadius: { industrial: '4px', panel: '8px' },
  },
}
```

> Catatan migrasi: nama token lama `gold`, `burgundy`, dan `surface` dipertahankan di kode sebagai alias — `gold` → ember, `burgundy` → panel gelap, `stone`/`white` tetap nilai terang untuk admin panel.

---

## 3. Tipografi

| Peran | Font | Fallback |
|---|---|---|
| Heading | **Archivo** (grotesque, weight 500–700) | Inter, system-ui, sans-serif |
| Body & UI | **Inter** | system-ui, sans-serif |
| Label, overline, angka, tabel | **JetBrains Mono** | ui-monospace, monospace |

### Skala

| Token | Ukuran (Desktop / Mobile) | Weight | Line-height |
|---|---|---|---|
| Display (Hero) | 64px / 40px | 700 | 1.1 |
| H1 | 48px / 32px | 700 | 1.15 |
| H2 | 36px / 28px | 600 | 1.2 |
| H3 | 24px / 20px | 600 | 1.3 |
| Body L | 18px / 16px | 400 | 1.7 |
| Body | 16px / 16px | 400 | 1.6 |
| Small | 14px | 400 | 1.5 |
| Overline/Label | 12px, uppercase, letter-spacing 0.14em | 600 | 1.4 |

- Overline memakai font mono, uppercase, tracking lebar, warna `--ember-bright`, di atas heading seksi (mis. `PRODUCTION CAPACITY`).
- Panjang baris teks maksimum ±70 karakter.

---

## 4. Layout & Spasi

- **Grid:** 12 kolom, container maks **1200px**, gutter 24px (mobile 16px).
- **Breakpoint:** `sm 640` · `md 768` · `lg 1024` · `xl 1280`.
- **Skala spasi (8pt):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Padding vertikal seksi:** 96px (desktop) / 56px (mobile).
- **Radius:** kartu 8px, tombol/input 4px, badge 4px (lembut terkendali).
- **Bayangan:** sangat halus; kartu memakai `shadow-card` (`0 10px 30px -18px rgba(28,26,23,0.18)`), hover `shadow-card-hover`. Modal/dropdown lebih tegas.

---

## 5. Komponen

### 5.1 Tombol

| Varian | Latar | Teks | Border | Hover |
|---|---|---|---|---|
| Primary | `--gold` | `#000` | — | `--gold-300` |
| Secondary | transparan | `--ivory` | 1px `--line` | border ember + latar putih |
| Ghost | transparan | `--ivory` | — | teks `--gold` |
| Danger (admin) | `--danger` | `#fff` | — | lebih gelap 8% |

- Tinggi 48px (besar) / 40px (default) / 32px (kecil); padding horizontal 24px.
- Fokus: outline 2px `--gold-300`, offset 2px.

### 5.2 Navbar

- Tinggi 68px, latar kertas 80% + blur; menjadi lebih solid saat scroll. Link memakai `whitespace-nowrap`.
- Logo kiri; menu tengah/kanan: Tentang · Produk · Kapasitas · Ekspor · Kontak.
- CTA kanan: **Request Quote** (Primary). Pemilih bahasa **ID | EN**.
- Link aktif: teks emas + garis bawah 2px emas.
- Mobile: hamburger → panel penuh latar kertas.

### 5.3 Hero

- Panel gelap `--panel-dark` dengan foto produk/pabrik + scrim gradien; teks putih eksplisit. Tinggi 70?78vh.
- Overline emas → Display heading ivory → subjudul → 2 tombol (Primary + Secondary).
- Baris statistik di bawah hero (mis. kapasitas, negara ekspor, tahun pengalaman) dengan garis emas tipis sebagai pemisah.

### 5.4 Kartu Produk

- Latar putih, border 1px `--line`, radius 8px, `shadow-card`.
- Gambar rasio 4:3, hover zoom 1.04.
- Nama produk (H3, ivory), asal (label emas), ringkasan 2 baris, link "Lihat Detail →" emas.
- Hover: border ember, naik 4px, `shadow-card-hover` (300ms ease-out).

### 5.5 Tabel Spesifikasi

- Header baris: latar `--surface-1`, teks `--ivory-muted`, uppercase mono kecil.
- Baris bergantian `--surface-1` / `--surface-2`; garis horizontal `--line`.
- Kolom: Parameter · Nilai · Satuan. Angka memakai `tabular-nums`.
- Mobile: tabel menjadi daftar bertumpuk (label di atas, nilai di bawah).

### 5.6 Halaman Detail Produk (Product Catalog)

Susunan:
1. Breadcrumb.
2. Galeri gambar (kiri) + ringkasan (kanan): nama, asal, badge sertifikasi, tombol **Request Quote**.
3. **Info Strip** — 4 kartu kecil: MOQ · Capacity · Lead Time · Origin (ikon emas + nilai).
4. Tab: **Specification · Packaging · Certification · Customization**.
5. Produk terkait.

| Field | Tampilan |
|---|---|
| Product name | H1 |
| Origin | Overline emas + ikon pin |
| Specification | Tabel spesifikasi (5.5) |
| MOQ | Info Strip |
| Packaging | Kartu kemasan dengan foto + dimensi |
| Capacity | Info Strip |
| Lead time | Info Strip |
| Certification | Logo + nama + nomor, badge outline emas |
| Available customization | Daftar centang emas |

### 5.7 Statistik / Counter

- Angka besar (Archivo 44px, ember), label kecil mono muted; animasi hitung saat masuk viewport (sekali).

### 5.8 Kartu Kemasan & Sertifikasi

- Kartu sama dengan kartu produk versi ringkas; sertifikasi memakai logo monokrom/ember pada latar putih.

### 5.9 Peta Ekspor / Daftar Negara

- Peta sederhana (SVG) dengan titik emas pada negara tujuan, atau grid bendera + nama negara.
- Tabel pendamping: negara · pelabuhan · incoterms.

### 5.10 Form Inquiry

- Input tinggi 48px, latar putih, border `--line`, teks tinta, placeholder muted.
- Fokus: border ember + ring `rgba(194,65,12,0.15)`.
- Error: border `--danger` + pesan merah di bawah field.
- Label di atas input (bukan placeholder-only).
- Layout dua kolom desktop, satu kolom mobile; tombol Primary penuh lebar di mobile.

### 5.11 Footer

- Latar `--panel-dark`, teks putih eksplisit, garis atas putih 10%.
- 4 kolom: Brand + deskripsi · Tautan cepat · Produk · Kontak.
- Bar bawah: hak cipta + tautan sosial.

### 5.12 Kartu Artikel (Blog/News)

- Sama dengan kartu produk: latar `--surface-2`, border `--line`, gambar rasio 16:9.
- Urutan: label kategori (overline emas) → judul (H3, ivory, maks 2 baris) → ringkasan 2 baris → tanggal (`--ivory-muted`) + "Baca Selengkapnya →" emas.
- Artikel unggulan: kartu lebar dua kolom (gambar kiri, teks kanan).
- Isi artikel: Body L, `line-height 1.8`, kutipan dengan garis kiri emas 3px, gambar dalam artikel radius 3px dengan caption kecil.

### 5.13 Galeri & Lightbox

- Grid 3 kolom desktop, 2 tablet, 1–2 mobile; jarak 16px; gambar radius 3px.
- Hover: overlay `rgba(28,26,23,0.6)` dengan ikon perbesar emas.
- Lightbox: latar `rgba(0,0,0,0.92)`, tombol tutup, prev/next berwarna emas, caption di bawah, navigasi dengan keyboard (←, →, Esc).
- Item video diberi ikon play emas di tengah thumbnail.
- Tab album mengikuti gaya tab detail produk (garis bawah emas pada tab aktif).

### 5.14 Badge & Chip

- Border hairline `--line`, latar putih, teks muted, font mono uppercase 10px, radius 4px (mis. "Export Ready", nama sertifikasi).

---

## 6. Susunan Halaman Publik

| Halaman | Urutan Seksi |
|---|---|
| **Home** | Hero → Statistik → Intro singkat (Visi/Misi ringkas) → Produk unggulan → Kapasitas → Kemampuan ekspor → CTA banner → Footer |
| **Tentang Kami** | Intro perusahaan → Visi & Misi (2 kolom kartu) → Nilai → Foto fasilitas |
| **Produk** | Judul + filter/pencarian → Grid kartu produk |
| **Detail Produk** | Lihat 5.6 |
| **Spesifikasi** | Tabel perbandingan antar produk + unduh spec sheet |
| **Kapasitas Produksi** | Statistik → Lini produksi → Galeri pabrik |
| **Kemasan** | Grid kartu kemasan + opsi private label |
| **MOQ** | Ketentuan umum + tabel MOQ per produk |
| **Kemampuan Ekspor** | Negara tujuan → Incoterms → Dokumen ekspor → Sertifikasi |
| **Blog / News** | Judul + filter kategori/pencarian → Artikel unggulan (besar) → Grid kartu artikel → Pagination |
| **Detail Artikel** | Breadcrumb → Judul + tanggal + kategori → Gambar utama → Isi artikel (lebar baca ±720px) → Bagikan → Artikel terkait |
| **Galeri** | Judul + tab album (Pabrik · Produk · Pengemasan · Pengiriman) → Grid masonry/rasio seragam → Lightbox |
| **Kontak** | Info kontak + peta + form inquiry |

Pola latar seksi bergantian: kertas → `--surface-1` → kertas agar ritme visual terjaga.

---

## 7. Admin Panel

Admin lebih fungsional, tetap satu keluarga visual.

### 7.1 Tema
- **Sidebar** hitam (`#000`) lebar 260px, item aktif: latar `--burgundy-700` + garis kiri emas 3px, ikon emas.
- **Area konten:** latar `#F7F4EF` (terang, nyaman untuk input panjang) dengan kartu putih; aksen burgundy untuk judul dan tombol utama emas atau burgundy.
- **Topbar:** judul halaman, pemilih bahasa konten (ID/EN), profil pengguna.
- Opsi mode gelap menggunakan token yang sama.

### 7.2 Komponen Admin
| Komponen | Panduan |
|---|---|
| Tabel data | Header burgundy-700 teks ivory, baris hover `#F1EBE0`, aksi (Edit/Hapus) di kolom kanan |
| Form | Dikelompokkan dalam kartu bertab: Umum · Spesifikasi · Kemasan · Sertifikasi · Kustomisasi · SEO |
| Repeater | Tombol "+ Tambah baris" outline emas, tombol hapus ikon merah |
| Status | Badge: Draft (abu), Published (hijau), Baru (emas), Diproses (kuning), Selesai (hijau) |
| Unggah gambar | Dropzone dengan pratinjau, rasio dan ukuran maksimum ditampilkan |
| Rich text | Toolbar minimal: heading, bold, list, link |
| Notifikasi | Toast kanan atas, auto-dismiss 4 detik |
| Konfirmasi hapus | Modal dengan tombol Danger |

### 7.3 Halaman Admin
Dashboard · Company Profile · Produk · Kategori · Kemasan · Sertifikasi · Kapasitas · Ekspor · Blog/News · Galeri · Banner · Media · Inquiry · Pengaturan.

> Admin hanya 1 orang, jadi menu manajemen pengguna/peran tidak ditampilkan pada MVP. Profil admin (ganti password) cukup di menu profil pada topbar.

### 7.4 Pemilih Bahasa Konten
- Setiap form konten memiliki tab **ID | EN** di bagian atas; tab yang belum terisi diberi penanda titik emas.
- Website publik: tombol **ID | EN** di navbar, bahasa terpilih diingat (cookie) dan tercermin di URL (`/id/...`, `/en/...`).

### 7.5 Data Dummy
- Produk dummy diberi label kecil "Dummy" di daftar admin agar mudah dikenali dan diganti.
- Gambar placeholder memakai latar burgundy dengan pola/ikon emas agar tetap selaras dengan brand.

---

## 8. Ikonografi & Gambar

- Ikon garis (stroke 1.5px), warna emas; set konsisten (mis. Lucide / Phosphor).
- Fotografi: pencahayaan hangat, kontras tinggi, latar gelap; briket difoto close-up dengan tekstur jelas.
- Semua gambar: format WebP, `alt` wajib, rasio konsisten (produk 4:3, hero 16:9).
- Hindari stok foto generik; prioritaskan foto asli pabrik dan produk.

---

## 9. Motion

| Elemen | Efek | Durasi |
|---|---|---|
| Hover kartu/tombol | Naik 4px, border emas | 200ms ease-out |
| Reveal saat scroll | Fade + translateY 16px | 500ms, sekali |
| Counter | Hitung naik | 1,2 dtk |
| Transisi halaman | Fade | 250ms |
| Navbar | Latar menjadi solid | 200ms |

- Hormati `prefers-reduced-motion` (matikan animasi non-esensial).

---

## 10. Aksesibilitas

- Kontras teks minimal 4,5:1 (ivory di hitam/burgundy dan emas di hitam memenuhi; teks hitam di tombol emas memenuhi).
- Fokus keyboard terlihat pada semua elemen interaktif.
- Target sentuh minimal 44×44px.
- Struktur heading berurutan, `alt` pada gambar, label pada semua input.
- Jangan mengandalkan warna saja untuk status (tambahkan teks/ikon).

---

## 11. Konten & Nada Bahasa

- Profesional, ringkas, berbasis fakta (angka, sertifikasi, kapasitas).
- Judul seksi dalam Inggris untuk audiens ekspor (mis. *Production Capacity*, *Export Capability*), dengan terjemahan ID untuk versi Indonesia.
- CTA konsisten: **Request Quote**, **View Specification**, **Contact Us**.

---

## 12. Checklist Handoff

- [ ] Token warna & tipografi diimplementasikan sebagai CSS variables / Tailwind config.
- [ ] Komponen inti: Navbar, Hero, Kartu Produk, Tabel Spesifikasi, Info Strip, Form, Footer.
- [ ] Desain mobile, tablet, desktop disetujui.
- [ ] Logo final (versi emas pada gelap dan versi gelap pada terang).
- [ ] Aset foto & dokumen sertifikasi tersedia.


# Briket Company — Sistem Company Profile

Website company profile B2B/ekspor + admin panel, dengan tema visual **terang, bersih, elegan, dan mewah** serta dilengkapi animasi halus (*smooth micro-interactions*).

| Lapisan | Teknologi |
|---|---|
| Backend / API | Laravel 11/12/13 + Sanctum (token) |
| Database | SQLite (siap pakai langsung) / MySQL (Laragon) |
| Frontend | React 18 + **TypeScript** + Vite + Tailwind CSS + React Router |
| Bahasa konten | ID / EN (disimpan sebagai JSON `{id, en}` di database) |

```
briket-company/
├── backend/           ← Laravel API + database sqlite siap pakai
├── backend-overlay/   ← File sumber kustom Laravel
├── frontend/          ← React + TypeScript (website publik + admin panel)
└── README.md
```

---

## Cara Menjalankan & Melihat Hasilnya Langsung

### 1. Jalankan Backend (Laravel API)
Buka terminal baru di folder `backend/`:

```bash
cd backend
php artisan serve
```
> **Catatan Laragon**: Jika muncul peringatan versi PHP (butuh PHP ≥ 8.3), pastikan di Laragon pilih menu **PHP > Version > 8.3**, atau jalankan perintah dengan path PHP 8.3:
> `& D:\Laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe artisan serve`

Backend akan aktif di: **`http://127.0.0.1:8000`**

- Database SQLite sudah dibuat dan di-seed dengan data lengkap (*dummy products, specs, packaging, blog, gallery, destinations, admin user*).
- Akun Admin:
  - **Email**: `admin@briket.test`
  - **Password**: `admin123`

---

### 2. Jalankan Frontend (React + Vite)
Buka terminal kedua di folder `frontend/`:

```bash
cd frontend
npm run dev
```

Buka browser di: **`http://localhost:5173`**

- **Halaman Beranda Publik (ID)**: `http://localhost:5173/id`
- **Halaman Beranda Publik (EN)**: `http://localhost:5173/en`
- **Katalog Produk**: `http://localhost:5173/id/products`
- **Tabel MOQ**: `http://localhost:5173/id/moq`
- **Spesifikasi Teknis**: `http://localhost:5173/id/specifications`
- **Kapasitas Produksi**: `http://localhost:5173/id/capacity`
- **Kemasan**: `http://localhost:5173/id/packaging`
- **Kemampuan Ekspor**: `http://localhost:5173/id/export`
- **Blog & Berita**: `http://localhost:5173/id/blog`
- **Galeri Foto & Video**: `http://localhost:5173/id/gallery`
- **Kontak & Form Inquiry**: `http://localhost:5173/id/contact`
- **Admin Panel**: `http://localhost:5173/admin` (login dengan `admin@briket.test` / `admin123`)

---

## Pembaruan Desain & Animasi:
1. **Warna Terang & Elegan (No More Pitch Black)**:
   - Mengganti latar belakang gelap gulita menjadi palet mewah hangat: *warm ivory/porcelain* (`#FAF8F5`, `#FFFFFF`), aksen *warm champagne/sand* (`#F4EFEA`), teks *deep charcoal* (`#1C1917`) dengan kontras tajam & mudah dibaca.
   - Kartu produk & konten menggunakan latar putih bersih dengan bayangan lembut (*soft ambient shadow*) dan aksen tepi emas (*warm gold* `#B9975B`).
   - Navbar menggunakan kaca buram terang (*frosted white backdrop blur*), navigasi teks gelap dengan efek hover emas.
   - Footer bernuansa *refined warm stone* yang bersih dan bersahabat.
2. **Animasi & Interaksi Halus (*Smooth Animations*)**:
   - Transisi halaman mulus dengan efek fade-in dan scroll otomatis ke atas.
   - Tombol dan kartu interaktif dengan efek angkat halus (*smooth hover lift* `-translate-y-1.5`), bayangan berkilau, dan zoom gambar (*smooth scale-105*).
   - Animasi angka statistik counter yang bergulir naik saat masuk viewport.
   - Tombol mengambang (Floating Action Button) WhatsApp di pojok kanan bawah dengan efek pulse glow.
   - Slider hero dengan pergantian slide yang mulus.
   - Lightbox modal dengan transisi backdrop blur dan navigasi keyboard yang halus.

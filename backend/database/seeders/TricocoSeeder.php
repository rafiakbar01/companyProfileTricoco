<?php

namespace Database\Seeders;

use App\Models\Banner;
use App\Models\Certification;
use App\Models\ExportDestination;
use App\Models\GalleryAlbum;
use App\Models\Packaging;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\SiteSetting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

/**
 * TricocoSeeder – mengganti semua data dummy ContentSeeder dengan data asli Tricoco.
 *
 * Jalankan dengan:
 *   php artisan db:seed --class=TricocoSeeder
 *
 * Seeder ini menghapus data lama (kecuali user/admin) lalu mengisi ulang.
 * Pastikan data sudah benar sebelum dijalankan di production.
 */
class TricocoSeeder extends Seeder
{
    private function bi(string $id, ?string $en = null): array
    {
        return ['id' => $id, 'en' => $en ?? $id];
    }

    public function run(): void
    {
        $this->command?->info('Menghapus data lama…');
        $this->truncateAll();

        $this->command?->info('Mengisi settings…');
        $this->settings();

        $this->command?->info('Mengisi banner…');
        $this->banners();

        $this->command?->info('Mengisi produk…');
        $this->products();

        $this->command?->info('Mengisi tujuan ekspor…');
        $this->destinations();

        $this->command?->info('Mengisi blog…');
        $this->blog();

        $this->command?->info('Mengisi galeri…');
        $this->gallery();

        $this->command?->info('Selesai! Data Tricoco berhasil diisi.');
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Truncate
    // ─────────────────────────────────────────────────────────────────────────
    private function truncateAll(): void
    {
        DB::statement('PRAGMA foreign_keys = OFF');
        foreach ([
            'product_specs', 'product_customizations', 'product_images',
            'product_packaging', 'product_certification',
            'products', 'packagings', 'certifications', 'product_categories',
            'banners', 'export_destinations',
            'gallery_items', 'gallery_albums',
            'posts', 'post_categories',
        ] as $table) {
            DB::table($table)->truncate();
        }
        // Hapus settings lama
        SiteSetting::truncate();
        DB::statement('PRAGMA foreign_keys = ON');
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Site Settings
    // ─────────────────────────────────────────────────────────────────────────
    private function settings(): void
    {
        $set = fn (string $k, array $v) => SiteSetting::updateOrCreate(['key' => $k], ['value' => $v]);

        // ── General ──────────────────────────────────────────────────────────
        $set('general', [
            'site_name' => 'Tricoco',
            'tagline'   => $this->bi(
                'Produsen Briket & Produk Kelapa Premium untuk Pasar Global',
                'Premium Charcoal Briquettes & Coconut Products for the Global Market'
            ),
            'logo'    => '/storage/uploads/tricoco-logo.png',
            'favicon' => null,
        ]);

        // ── Company / About ───────────────────────────────────────────────────
        $set('company', [
            'headline' => $this->bi(
                'Mitra Ekspor Terpercaya dari Indonesia',
                'Your Trusted Export Partner from Indonesia'
            ),
            'intro' => $this->bi(
                "Tricoco adalah perusahaan ekspor berbasis di Indonesia yang bergerak di bidang produk kelapa dan arang briket premium. Kami bekerja langsung bersama petani kelapa lokal di Sumatera, Jawa, Kalimantan, dan Sulawesi untuk memastikan bahan baku terbaik tersedia sepanjang tahun.\n\nDengan fasilitas produksi modern dan sistem pengendalian mutu ketat, kami menghasilkan briket shisha, briket BBQ, gula merah, dan cocopeat yang memenuhi standar importir dari Timur Tengah, Eropa, Asia Timur, dan Amerika.\n\nSetiap pesanan didukung dokumen ekspor lengkap, fleksibilitas kemasan custom, dan layanan private label untuk memperkuat brand buyer di pasar mereka.",
                "Tricoco is an Indonesia-based export company specialising in premium coconut products and charcoal briquettes. We work directly with local coconut farmers across Sumatra, Java, Kalimantan, and Sulawesi to secure the finest raw materials year-round.\n\nWith modern production facilities and a rigorous quality-control system, we produce shisha briquettes, BBQ briquettes, brown sugar, and cocopeat that meet the standards of importers across the Middle East, Europe, East Asia, and the Americas.\n\nEvery order is backed by complete export documentation, flexible custom packaging, and private-label services to strengthen buyers' brands in their markets."
            ),
            'vision' => $this->bi(
                'Menjadi pemasok produk kelapa pilihan dunia yang berkelanjutan dan terpercaya.',
                'To be the world\'s preferred and sustainable coconut-product supplier.'
            ),
            'mission' => [
                $this->bi(
                    'Menghasilkan produk kelapa berkualitas tinggi secara konsisten melalui kemitraan dengan petani lokal.',
                    'Consistently produce high-quality coconut products through partnerships with local farmers.'
                ),
                $this->bi(
                    'Memberikan layanan ekspor yang cepat, transparan, dan sesuai regulasi negara tujuan.',
                    'Deliver export services that are fast, transparent, and compliant with destination-country regulations.'
                ),
                $this->bi(
                    'Mendukung keberlanjutan lingkungan dengan memanfaatkan setiap bagian buah kelapa.',
                    'Support environmental sustainability by utilising every part of the coconut.'
                ),
                $this->bi(
                    'Membangun hubungan jangka panjang berbasis kepercayaan dan integritas dengan mitra bisnis global.',
                    'Build long-term, trust-based relationships with global business partners.'
                ),
            ],
            'history' => $this->bi(
                "Tricoco berdiri pada tahun 2015 di Sumatera Selatan sebagai unit usaha pengolahan tempurung kelapa. Dalam lima tahun pertama, kami memfokuskan diri pada produksi arang dan briket shisha, kemudian memperluas lini produk ke briket BBQ, gula merah kelapa dan aren, serta cocopeat untuk pasar hortikultura global.\n\nHingga kini kami telah melayani buyer dari lebih dari 25 negara dan terus memperkuat jaringan petani mitra di seluruh kepulauan Indonesia.",
                "Tricoco was established in 2015 in South Sumatra as a coconut-shell processing unit. In the first five years we focused on charcoal and shisha briquette production, then expanded our product lines to BBQ briquettes, coconut and palm sugar, and cocopeat for the global horticulture market.\n\nTo date we have served buyers from more than 25 countries and continue to strengthen our farmer-partner network across the Indonesian archipelago."
            ),
            'founded_year' => '2015',
            'image'        => null, // upload foto pabrik via admin panel
            'values' => [
                [
                    'title' => $this->bi('Kualitas', 'Quality'),
                    'text'  => $this->bi(
                        'Setiap batch diuji di laboratorium internal sebelum pengiriman.',
                        'Every batch is tested in our internal laboratory before shipment.'
                    ),
                ],
                [
                    'title' => $this->bi('Kemitraan Petani', 'Farmer Partnership'),
                    'text'  => $this->bi(
                        'Kami membeli langsung dari petani lokal untuk harga adil dan kualitas terkontrol.',
                        'We buy directly from local farmers for fair pricing and controlled quality.'
                    ),
                ],
                [
                    'title' => $this->bi('Keberlanjutan', 'Sustainability'),
                    'text'  => $this->bi(
                        'Zero-waste: tempurung, sabut, air, dan daging kelapa semua dimanfaatkan.',
                        'Zero-waste: shells, coir, water, and coconut meat are all utilised.'
                    ),
                ],
                [
                    'title' => $this->bi('Transparansi', 'Transparency'),
                    'text'  => $this->bi(
                        'Spesifikasi, COA, dan harga disampaikan secara terbuka tanpa biaya tersembunyi.',
                        'Specifications, COA, and pricing are shared openly with no hidden costs.'
                    ),
                ],
            ],
        ]);

        // ── Capacity ──────────────────────────────────────────────────────────
        $set('capacity', [
            'description' => $this->bi(
                'Fasilitas produksi Tricoco dirancang untuk melayani order kontainer skala besar dengan konsistensi kualitas yang terjaga di setiap batch.',
                'Tricoco\'s production facility is designed to handle large-scale container orders while maintaining consistent quality across every batch.'
            ),
            'stats' => [
                ['label' => $this->bi('Kapasitas per Bulan', 'Monthly Capacity'),     'value' => '300 Ton'],
                ['label' => $this->bi('Lini Produksi',       'Production Lines'),     'value' => '4'],
                ['label' => $this->bi('Negara Tujuan',       'Export Countries'),     'value' => '25+'],
                ['label' => $this->bi('Tahun Pengalaman',    'Years of Experience'),  'value' => '10+'],
            ],
            'lines' => [
                [
                    'name'        => $this->bi('Lini Briket Shisha Cubes', 'Shisha Briquette Cubes Line'),
                    'description' => $this->bi(
                        'Pencetakan presisi briket kubus (25×25×25 mm) 1 kg box (72 pcs) berkapasitas 150 ton/bulan.',
                        'Precision pressing of cube briquettes (25×25×25 mm) 1 kg box (72 pcs) with 150 tons/month capacity.'
                    ),
                ],
                [
                    'name'        => $this->bi('Lini Briket BBQ Pillow', 'BBQ Briquette Pillow Line'),
                    'description' => $this->bi(
                        'Produksi briket bantal (pillow) 1 kg box jendela berkapasitas 120 ton/bulan untuk pasar retail dan restoran.',
                        'Production of pillow briquettes in 1 kg window box with 120 tons/month capacity for retail and food service.'
                    ),
                ],
                [
                    'name'        => $this->bi('Lini Palm Sugar Organik', 'Organic Palm Sugar Line'),
                    'description' => $this->bi(
                        'Pengolahan gula aren kristal organik pouch 500 gr dari mitra petani terverifikasi, kapasitas 50 ton/bulan.',
                        'Processing of organic granulated palm sugar in 500 g pouches with 50 tons/month capacity.'
                    ),
                ],
                [
                    'name'        => $this->bi('Lini Cocopeat Premium Block', 'Premium Cocopeat Block Line'),
                    'description' => $this->bi(
                        'Pencucian, pengayakan, dan kompresi blok cocopeat low EC & netral pH berkapasitas 100 ton/bulan.',
                        'Washing, sieving, and compression of low EC neutral pH cocopeat blocks with 100 tons/month capacity.'
                    ),
                ],
            ],
            'gallery' => [],
        ]);

        // ── Packaging / Private Label ─────────────────────────────────────────
        $set('packaging', [
            'intro' => $this->bi(
                'Kami menyediakan berbagai pilihan kemasan ekspor mulai dari retail box, master carton, hingga karung curah, disesuaikan dengan kebutuhan buyer.',
                'We offer a range of export packaging options from retail boxes, master cartons, to bulk bags, tailored to buyer requirements.'
            ),
            'private_label' => $this->bi(
                "Tricoco melayani private label untuk semua produk. Minimum order untuk private label adalah 1 kontainer 20 ft (setara MOQ standar). Biaya desain kemasan gratis untuk desain berbasis template kami; desain custom dikenakan biaya Rp 500.000–1.500.000 tergantung kompleksitas. Waktu pengerjaan kemasan baru 10–14 hari kerja setelah desain disetujui.",
                "Tricoco offers private label services for all products. Minimum order for private label is 1 × 20 ft container (equivalent to standard MOQ). Packaging design is free when using our templates; custom design is charged at IDR 500,000–1,500,000 depending on complexity. Lead time for new packaging artwork is 10–14 working days after design approval."
            ),
        ]);

        // ── MOQ ───────────────────────────────────────────────────────────────
        $set('moq', [
            'note' => $this->bi(
                'MOQ berlaku per jenis produk. Pesanan campuran beberapa produk dalam satu kontainer dapat dinegosiasikan.',
                'MOQ applies per product type. Mixed orders of several products within one container can be negotiated.'
            ),
            'terms' => [
                $this->bi('Pembayaran: 30% T/T di muka, sisa sebelum pengiriman; atau L/C at sight.', 'Payment: 30% T/T in advance, balance before shipment; or L/C at sight.'),
                $this->bi('Sampel: tersedia atas permintaan; gratis untuk buyer terverifikasi, ongkos kirim ditanggung buyer.', 'Samples: available on request; free for verified buyers, shipping cost borne by buyer.'),
                $this->bi('Pesanan campuran diperbolehkan dalam satu kontainer (mixed container).', 'Mixed-product orders are allowed in one container.'),
                $this->bi('Lead time produksi: 14–21 hari kerja setelah PO dan DP diterima.', 'Production lead time: 14–21 working days after PO and down-payment received.'),
                $this->bi('Incoterms: FOB Tanjung Priok atau CIF pelabuhan tujuan.', 'Incoterms: FOB Tanjung Priok or CIF destination port.'),
            ],
        ]);

        // ── Export ────────────────────────────────────────────────────────────
        $set('export', [
            'description' => $this->bi(
                'Tricoco berpengalaman mengekspor ke lebih dari 25 negara dengan dokumen ekspor lengkap, pengiriman terjadwal, dan dukungan kepabeanan penuh.',
                'Tricoco is experienced in exporting to more than 25 countries with complete export documentation, scheduled shipments, and full customs support.'
            ),
            'loading_port' => 'Tanjung Priok, Jakarta',
            'incoterms'    => [
                ['name' => 'FOB'],
                ['name' => 'CFR'],
                ['name' => 'CIF'],
            ],
            'documents' => [
                ['title' => $this->bi('Commercial Invoice & Packing List',     'Commercial Invoice & Packing List')],
                ['title' => $this->bi('Certificate of Origin (SKA Form A)',    'Certificate of Origin (SKA Form A)')],
                ['title' => $this->bi('Bill of Lading',                        'Bill of Lading')],
                ['title' => $this->bi('Certificate of Analysis (COA)',         'Certificate of Analysis (COA)')],
                ['title' => $this->bi('Phytosanitary Certificate (bila wajib)','Phytosanitary Certificate (where required)')],
                ['title' => $this->bi('MSDS – Material Safety Data Sheet',     'MSDS – Material Safety Data Sheet')],
                ['title' => $this->bi('Sertifikat Halal (Gula Merah)',         'Halal Certificate (Brown Sugar)')],
            ],
        ]);

        // ── Contact ───────────────────────────────────────────────────────────
        $set('contact', [
            'address'  => $this->bi(
                'Jl. Industri No. [•••], Kawasan Industri [•••], Sumatera Selatan, Indonesia\n(Alamat lengkap akan diisi setelah konfirmasi NIB dan izin ekspor)',
                '[•••] Industrial Zone, South Sumatra, Indonesia\n(Full address to be confirmed after NIB and export licence verification)'
            ),
            'email'     => 'info@tricoco.idn',           // ganti dengan domain resmi
            'phone'     => '+62 [•••] [•••] [•••]',     // ganti nomor resmi
            'whatsapp'  => '62[•••][•••][•••]',          // ganti: format tanpa + dan spasi
            'hours'     => $this->bi(
                'Senin–Jumat, 08.00–17.00 WIB',
                'Mon–Fri, 08:00–17:00 WIB (GMT+7)'
            ),
            'map_embed'      => '',  // paste URL embed Google Maps
            'instagram'      => 'https://instagram.com/tricoco.idn',   // ganti jika berbeda
            'facebook'       => '',
            'linkedin'       => 'https://linkedin.com/company/tricoco',// ganti jika berbeda
            'notify_email'   => 'info@tricoco.idn',
        ]);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Banners
    // ─────────────────────────────────────────────────────────────────────────
    private function banners(): void
    {
        Banner::create([
            'title'     => $this->bi('Premium Shisha Coconut Charcoal', 'Premium Shisha Coconut Charcoal'),
            'subtitle'  => $this->bi(
                '100% natural coconut charcoal, low ash, clean burn, 1 kg (72 pcs cubes). Siap ekspor ke pasar global.',
                '100% natural coconut charcoal, low ash, clean burn, 1 kg (72 pcs cubes). Ready for global export.'
            ),
            'image'     => '/storage/uploads/products/shisha-briquette-cube.jpg',
            'cta_label' => $this->bi('Lihat Produk', 'View Products'),
            'cta_link'  => '/products/shisha-briquette-cubes',
            'sort_order' => 1,
        ]);

        Banner::create([
            'title'     => $this->bi('Premium BBQ Coconut Briquettes (Pillow)', 'Premium BBQ Coconut Briquettes (Pillow)'),
            'subtitle'  => $this->bi(
                'Long burn & high heat briquette dengan kemasan box ritel 1 kg. Api stabil, odorless, dan eco-friendly.',
                'Long burn & high heat briquette in a 1 kg retail window box. Stable flame, odorless, and eco-friendly.'
            ),
            'image'     => '/storage/uploads/products/bbq-briquette-pillow.jpg',
            'cta_label' => $this->bi('Minta Penawaran', 'Request Quote'),
            'cta_link'  => '/products/bbq-briquette-pillow',
            'sort_order' => 2,
        ]);

        Banner::create([
            'title'     => $this->bi('Organic Palm Sugar & Premium Cocopeat', 'Organic Palm Sugar & Premium Cocopeat'),
            'subtitle'  => $this->bi(
                'Gula aren organik kemasan pouch 500 gr dan blok cocopeat terkompresi kualitas ekspor langsung dari Indonesia.',
                'Organic palm sugar in 500 g pouches and export-grade compressed cocopeat blocks directly from Indonesia.'
            ),
            'image'     => '/storage/uploads/products/gula-aren-palm-sugar.jpg',
            'cta_label' => $this->bi('Pelajari Produk', 'Explore Products'),
            'cta_link'  => '/products',
            'sort_order' => 3,
        ]);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Products
    // ─────────────────────────────────────────────────────────────────────────
    private function products(): void
    {
        // ── Kemasan ──────────────────────────────────────────────────────────
        $packShisha = Packaging::create([
            'name'        => $this->bi('Box Ritel 1 kg – Shisha Cubes', '1 kg Retail Box – Shisha Cubes'),
            'material'    => $this->bi('Karton cetak penuh warna premium + inner plastik', 'Full-colour premium printed carton + inner plastic wrap'),
            'size'        => '1 kg / 72 pcs cubes', 'dimension' => '20 × 15 × 10 cm',
            'image'       => '/storage/uploads/products/shisha-charcoal-cubes.jpg',
            'sort_order'  => 1,
            'description' => $this->bi('Kemasan box ritel 1 kg eksklusif dengan 72 pcs kubus arang kelapa premium, siap dipajang di pasar ritel global.', 'Exclusive 1 kg retail box containing 72 pcs premium coconut charcoal cubes, shelf-ready for global markets.'),
        ]);

        $packBBQ = Packaging::create([
            'name'        => $this->bi('Box Ritel 1 kg – BBQ Pillow (Window)', '1 kg Retail Box – BBQ Pillow (Window)'),
            'material'    => $this->bi('Karton tebal dengan jendela display die-cut', 'Heavyweight printed carton with die-cut display window'),
            'size'        => '1 kg pillow briquettes', 'dimension' => '20 × 15 × 12 cm',
            'image'       => '/storage/uploads/products/bbq-pillow-briquettes.jpg',
            'sort_order'  => 2,
            'description' => $this->bi('Kemasan box ritel 1 kg dengan jendela display transparan memperlihatkan bentuk briket pillow.', '1 kg retail box with a clear display window highlighting the pillow briquette shape.'),
        ]);

        $packSugar = Packaging::create([
            'name'        => $this->bi('Standing Pouch 500 gr – Palm Sugar', '500 g Standing Pouch – Palm Sugar'),
            'material'    => $this->bi('Kraft paper multi-layer dengan zipper & foil lining', 'Multi-layer kraft paper with zipper & barrier foil lining'),
            'size'        => '500 gr', 'dimension' => '24 × 16 × 8 cm',
            'image'       => '/storage/uploads/products/palm-sugar-organik.jpg',
            'sort_order'  => 3,
            'description' => $this->bi('Pouch ramah lingkungan kedap udara dengan zipper lock dan tabel informasi nutrisi lengkap.', 'Airtight eco-friendly standing pouch with resealable zipper and full nutritional information.'),
        ]);

        $packCoco = Packaging::create([
            'name'        => $this->bi('Wrapped Block – Cocopeat 5 kg', 'Wrapped Block – 5 kg Cocopeat'),
            'material'    => $this->bi('Blok terkompresi dengan shrink-wrap & label Tricoco', 'Compressed block with heat shrink-wrap & Tricoco brand label'),
            'size'        => '5 kg / blok (ekspansi ±80 L)', 'dimension' => '30 × 30 × 15 cm',
            'image'       => '/storage/uploads/products/cocopeat-premium.jpg',
            'sort_order'  => 4,
            'description' => $this->bi('Blok cocopeat terkompresi higienis dengan label brand eksklusif untuk proteksi maksimal saat pengiriman kontainer.', 'Hygienic compressed cocopeat block with branded sleeve for maximum protection in export containers.'),
        ]);

        $packMaster10 = Packaging::create([
            'name'        => $this->bi('Master Carton 10 kg (Export)', '10 kg Master Carton (Export)'),
            'material'    => $this->bi('Karton corrugated double-wall 5 lapis', '5-ply heavy-duty double-wall corrugated carton'),
            'size'        => '10 kg (10 × 1 kg inner)', 'dimension' => '40 × 30 × 25 cm',
            'image'       => '/storage/uploads/mockups/pack-master-carton-10kg.jpg',
            'sort_order'  => 5,
            'description' => $this->bi('Master box standar ekspor memuat 10 pack box ritel 1 kg, kokoh untuk penumpukan palet dalam kontainer.', 'Standard export master carton holding 10 × 1 kg retail boxes, built for pallet stacking.'),
        ]);

        $packPP25 = Packaging::create([
            'name'        => $this->bi('Karung PP Curah 25 kg', '25 kg PP Bulk Bag'),
            'material'    => $this->bi('Polypropylene anyam laminated', 'Laminated woven polypropylene'),
            'size'        => '25 kg', 'dimension' => '65 × 45 cm',
            'image'       => '/storage/uploads/mockups/pack-pp-bag-25kg.jpg',
            'sort_order'  => 6,
            'description' => $this->bi('Kemasan karung curah volume besar untuk buyer komersial dan industri.', 'High-volume bulk bag for commercial and industrial buyers.'),
        ]);

        // ── Sertifikasi ───────────────────────────────────────────────────────
        $cISO = Certification::create([
            'name' => 'ISO 9001:2015', 'issuer' => 'International Standards Organisation',
            'number' => 'ISO-9001-TRI', 'valid_until' => '2027-12-31', 'sort_order' => 1,
        ]);
        $cCOA = Certification::create([
            'name' => 'Certificate of Analysis (COA)', 'issuer' => 'Laboratorium Pengujian Mutu Tricoco',
            'number' => null, 'sort_order' => 2,
        ]);
        $cMSDS = Certification::create([
            'name' => 'MSDS – Material Safety Data Sheet', 'issuer' => 'Tricoco Quality Assurance',
            'number' => null, 'sort_order' => 3,
        ]);
        $cPhyto = Certification::create([
            'name' => 'Phytosanitary Certificate', 'issuer' => 'Kementerian Pertanian RI',
            'number' => null, 'sort_order' => 4,
        ]);
        $cHalal = Certification::create([
            'name' => 'Sertifikat Halal MUI', 'issuer' => 'Majelis Ulama Indonesia / BPJPH',
            'number' => 'HALAL-ID-TRI', 'sort_order' => 5,
        ]);
        $cFood = Certification::create([
            'name' => 'Food Safety Certificate', 'issuer' => 'Badan Pengawas Pangan',
            'number' => null, 'sort_order' => 6,
        ]);

        // ── Kategori ──────────────────────────────────────────────────────────
        $catShisha = ProductCategory::create([
            'name' => $this->bi('Shisha Charcoal', 'Shisha Charcoal'), 'slug' => 'shisha-charcoal', 'sort_order' => 1,
            'description' => $this->bi(
                'Briket tempurung kelapa premium kubus untuk shisha/hookah. Kadar abu rendah, panas stabil, hampir tanpa asap.',
                'Premium coconut shell cube briquettes for shisha/hookah. Low ash, stable heat, virtually smoke-free.'
            ),
        ]);
        $catBBQ = ProductCategory::create([
            'name' => $this->bi('BBQ Charcoal', 'BBQ Charcoal'), 'slug' => 'bbq-charcoal', 'sort_order' => 2,
            'description' => $this->bi(
                'Briket arang kelapa bentuk bantal (pillow) untuk panggangan dan barbekyu restoran maupun rumah tangga.',
                'Pillow-shaped coconut charcoal briquettes for grilling and barbecue in restaurants and homes.'
            ),
        ]);
        $catGula = ProductCategory::create([
            'name' => $this->bi('Gula Aren Organik', 'Organic Palm Sugar'), 'slug' => 'organic-palm-sugar', 'sort_order' => 3,
            'description' => $this->bi(
                'Gula aren alami organik murni tanpa bahan kimia & pengawet, kaya mineral dengan indeks glikemik rendah.',
                'Pure natural organic palm sugar without chemicals or preservatives, mineral-rich with a low glycaemic index.'
            ),
        ]);
        $catCoco = ProductCategory::create([
            'name' => $this->bi('Cocopeat', 'Cocopeat'), 'slug' => 'cocopeat', 'sort_order' => 4,
            'description' => $this->bi(
                'Media tanam organik sabut kelapa terkompresi dengan kontrol EC dan pH untuk hortikultura dan pertanian.',
                'Organic growing medium from compressed coconut coir with strict EC and pH control for horticulture.'
            ),
        ]);

        // ── Lead times & kustomisasi ──────────────────────────────────────────
        $leadBriket = $this->bi(
            '14–21 hari kerja setelah PO dan down-payment diterima',
            '14–21 working days after PO and down-payment received'
        );
        $leadAgro = $this->bi(
            '10–14 hari kerja setelah PO dan down-payment diterima',
            '10–14 working days after PO and down-payment received'
        );

        $customBriket = [
            ['text' => $this->bi('Private label: cetak logo dan desain brand buyer pada box kemasan', 'Private label: buyer brand logo and artwork printed on packaging box')],
            ['text' => $this->bi('Ukuran dan densitas disesuaikan permintaan pasar tujuan', 'Custom size and density per target market requirement')],
            ['text' => $this->bi('Inner plastic wrap kedap udara untuk menjaga kelembapan', 'Airtight inner plastic wrap to preserve low moisture')],
            ['text' => $this->bi('Master carton 10 kg bermerek dengan palletising ekspor', 'Branded 10 kg master carton with export palletising')],
        ];

        $customSugar = [
            ['text' => $this->bi('Kemasan pouch 250 g, 500 g, 1 kg, atau karung curah 25 kg', 'Pouch sizes: 250 g, 500 g, 1 kg, or 25 kg bulk bag')],
            ['text' => $this->bi('Label private label kustom dalam berbagai bahasa', 'Custom private label in multiple languages')],
            ['text' => $this->bi('Pilihan tingkat kehalusan butiran (granule mesh 16/18)', 'Choice of granulation mesh size (16/18 mesh)')],
        ];

        $customCoco = [
            ['text' => $this->bi('Washed (EC < 0.5 mS/cm) atau Unwashed sesuai permintaan buyer', 'Washed (EC < 0.5 mS/cm) or Unwashed to buyer specification')],
            ['text' => $this->bi('Kemasan blok 5 kg atau grow bag custom', '5 kg block or custom grow bag packaging')],
            ['text' => $this->bi('Private label pada shrink sleeve pembungkus blok', 'Private label on block shrink sleeve')],
        ];

        // ═════════════════════════════════════════════════════════════════════
        // 1. Shisha Briquette – Cubes
        // ═════════════════════════════════════════════════════════════════════
        $p1 = Product::create([
            'product_category_id' => $catShisha->id,
            'name'    => $this->bi('Shisha Briquette – Cubes', 'Shisha Briquette – Cubes'),
            'slug'    => 'shisha-briquette-cubes',
            'origin'  => $this->bi('Indonesia', 'Indonesia'),
            'summary' => $this->bi(
                'Briket kubus tempurung kelapa premium 100% natural. Kemasan 1 kg (72 pcs cubes), kadar abu <2.5%, panas stabil 90–120 menit.',
                'Premium 100% natural coconut shell cube briquettes. 1 kg pack (72 pcs cubes), ash content <2.5%, stable heat 90–120 min.'
            ),
            'description' => $this->bi(
                "Shisha Briquette Cubes Tricoco diproduksi khusus dari 100% tempurung kelapa tua Indonesia pilihan. Dirancang dengan formula presisi tinggi yang menghasilkan pembakaran bersih (clean burn), abu putih minimalis di bawah 2.5%, dan panas stabil tanpa aroma yang mengganggu rasa shisha.\n\nDikemas dalam box ritel eksklusif 1 kg berisi 72 pcs kubus ukuran 25×25×25 mm dengan inner wrap plastik pelindung kelembapan. Cocok untuk pasar retail, lounge shisha, dan distributor global.",
                "Tricoco Shisha Briquette Cubes are crafted exclusively from 100% selected mature Indonesian coconut shells. Formulated with high-precision pressing to deliver clean burning, minimal white ash under 2.5%, and consistent stable heat without altering the shisha flavour.\n\nPackaged in an exclusive 1 kg retail box containing 72 pcs of 25×25×25 mm cubes with protective inner plastic wrap. Ideal for retail markets, shisha lounges, and global distributors."
            ),
            'moq_value'       => 20, 'moq_unit' => 'ton',
            'moq_note'        => $this->bi('Setara 1 kontainer 20 ft (≈ 2.000 karton master 10 kg)', 'Equivalent to 1 × 20 ft container (≈ 2,000 master cartons of 10 kg)'),
            'capacity_value'  => 150, 'capacity_unit' => 'ton', 'capacity_period' => 'month',
            'lead_time'       => $leadBriket,
            'is_featured'     => true, 'is_dummy' => false, 'status' => 'published', 'sort_order' => 1,
        ]);
        $p1->syncRelations([
            'specs' => [
                ['parameter' => $this->bi('Ukuran',         'Size'),           'value' => '25 × 25 × 25',  'unit' => 'mm'],
                ['parameter' => $this->bi('Kemasan',        'Packaging'),      'value' => '1 kg · 72 pcs', 'unit' => 'box'],
                ['parameter' => $this->bi('Bahan Baku',     'Raw Material'),   'value' => '100% Coconut Shell', 'unit' => null],
                ['parameter' => $this->bi('Kadar Abu',      'Ash Content'),    'value' => '< 2.5',         'unit' => '%'],
                ['parameter' => $this->bi('Warna Abu',      'Ash Colour'),     'value' => 'Putih Alami / White', 'unit' => null],
                ['parameter' => $this->bi('Kadar Air',      'Moisture'),       'value' => '< 5',           'unit' => '%'],
                ['parameter' => $this->bi('Karbon Tetap',   'Fixed Carbon'),   'value' => '> 80',          'unit' => '%'],
                ['parameter' => $this->bi('Nilai Kalor',    'Calorific Value'),'value' => '7.200–7.500',   'unit' => 'kcal/kg'],
                ['parameter' => $this->bi('Waktu Bakar',    'Burning Time'),   'value' => '90–120',        'unit' => 'menit'],
            ],
            'customizations'    => $customBriket,
            'images'            => [
                ['path' => '/storage/uploads/products/shisha-briquette-cube.jpg'],
                ['path' => '/storage/uploads/products/shisha-charcoal-cubes.jpg'],
            ],
            'packaging_ids'     => [$packShisha->id, $packMaster10->id],
            'certification_ids' => [$cCOA->id, $cMSDS->id, $cISO->id],
        ]);

        // ═════════════════════════════════════════════════════════════════════
        // 2. BBQ Briquette – Pillow
        // ═════════════════════════════════════════════════════════════════════
        $p2 = Product::create([
            'product_category_id' => $catBBQ->id,
            'name'    => $this->bi('BBQ Briquette – Pillow', 'BBQ Briquette – Pillow'),
            'slug'    => 'bbq-briquette-pillow',
            'origin'  => $this->bi('Indonesia', 'Indonesia'),
            'summary' => $this->bi(
                'Briket bantal arang kelapa premium untuk grill & barbekyu. Kemasan 1 kg box jendela, api tahan lama 2–3 jam, odorless & bebas kimia.',
                'Premium pillow-shaped coconut charcoal for barbecue and grilling. 1 kg window box, long-lasting 2–3 hr burn, odorless & chemical-free.'
            ),
            'description' => $this->bi(
                "BBQ Briquette Pillow Tricoco dirancang khusus untuk memanggang daging, seafood, dan hidangan barbekyu dengan panas merata dan tahan lama hingga 2–3 jam per sesi. Bentuk bantal (pillow) aerodinamis memudahkan aliran oksigen untuk penyalaan cepat dan bara stabil.\n\nDikemas dalam box ritel modern 1 kg lengkap dengan die-cut window transparan dan pegangan ergonomis. Pilihan utama untuk restoran steak, supermarket ritel, dan distributor BBQ di Eropa, Timur Tengah, dan Amerika.",
                "Tricoco BBQ Briquette Pillow is specially engineered for grilling meats, seafood, and barbecue delicacies with uniform, long-lasting heat lasting 2–3 hours per session. The aerodynamic pillow shape optimises airflow for swift ignition and a steady glow.\n\nPackaged in a modern 1 kg retail box featuring a clear display window. The premier choice for steakhouses, retail supermarkets, and BBQ distributors across Europe, the Middle East, and the Americas."
            ),
            'moq_value'       => 20, 'moq_unit' => 'ton',
            'moq_note'        => $this->bi('Setara 1 kontainer 20 ft', 'Equivalent to 1 × 20 ft container'),
            'capacity_value'  => 120, 'capacity_unit' => 'ton', 'capacity_period' => 'month',
            'lead_time'       => $leadBriket,
            'is_featured'     => true, 'is_dummy' => false, 'status' => 'published', 'sort_order' => 2,
        ]);
        $p2->syncRelations([
            'specs' => [
                ['parameter' => $this->bi('Bentuk',         'Shape'),          'value' => 'Bantal / Pillow', 'unit' => null],
                ['parameter' => $this->bi('Kemasan',        'Packaging'),      'value' => '1 kg Window Box', 'unit' => null],
                ['parameter' => $this->bi('Bahan Baku',     'Raw Material'),   'value' => 'Coconut Charcoal Blend', 'unit' => null],
                ['parameter' => $this->bi('Waktu Bakar',    'Burning Time'),   'value' => '2–3',           'unit' => 'jam / hours'],
                ['parameter' => $this->bi('Kadar Abu',      'Ash Content'),    'value' => '< 4',           'unit' => '%'],
                ['parameter' => $this->bi('Kadar Air',      'Moisture'),       'value' => '< 6',           'unit' => '%'],
                ['parameter' => $this->bi('Nilai Kalor',    'Calorific Value'),'value' => '6.800–7.200',   'unit' => 'kcal/kg'],
                ['parameter' => $this->bi('Keunggulan',     'Highlights'),     'value' => 'Odorless · Low Ash · Eco Friendly', 'unit' => null],
            ],
            'customizations'    => $customBriket,
            'images'            => [
                ['path' => '/storage/uploads/products/bbq-briquette-pillow.jpg'],
                ['path' => '/storage/uploads/products/bbq-pillow-briquettes.jpg'],
            ],
            'packaging_ids'     => [$packBBQ->id, $packMaster10->id, $packPP25->id],
            'certification_ids' => [$cCOA->id, $cMSDS->id],
        ]);

        // ═════════════════════════════════════════════════════════════════════
        // 3. Palm Sugar Organik (Gula Aren)
        // ═════════════════════════════════════════════════════════════════════
        $p3 = Product::create([
            'product_category_id' => $catGula->id,
            'name'    => $this->bi('Palm Sugar Organik (Gula Aren)', 'Organic Palm Sugar'),
            'slug'    => 'organic-palm-sugar',
            'origin'  => $this->bi('Indonesia', 'Indonesia'),
            'summary' => $this->bi(
                'Gula aren organik murni 100% alami tanpa bahan kimia. Kemasan pouch 500 gr dengan zip lock, indeks glikemik rendah, unrefined.',
                '100% pure natural organic palm sugar. 500 g resealable pouch, low glycaemic index, unrefined, chemical-free.'
            ),
            'description' => $this->bi(
                "Palm Sugar Organik Tricoco dibuat dari 100% nira segar pohon enau (Arenga pinnata) Indonesia yang dipanen secara lestari. Diproses secara alami tanpa pemutih, tanpa pengawet, dan tanpa gula rafinasi tambahan, menghasilkan cita rasa karamel yang mendalam serta aroma khas yang memikat.\n\nMemiliki indeks glikemik rendah dan kaya akan nutrisi mikro alami (kalium, magnesium, zat besi). Dikemas dalam standing pouch 500 gr ramah pangan dengan zipper kedap udara dan tabel informasi gizi berstandar internasional.",
                "Tricoco Organic Palm Sugar is produced from 100% fresh sap of Indonesian sugar palm trees (Arenga pinnata) harvested sustainably. Naturally processed without bleaching, chemical additives, or refined cane sugar, yielding a deep caramel profile and distinctive aroma.\n\nBoasting a low glycaemic index and rich in natural micronutrients (potassium, magnesium, iron). Packaged in a food-safe 500 g standing pouch with resealable zipper and international-standard nutrition facts."
            ),
            'moq_value'       => 5, 'moq_unit' => 'ton',
            'moq_note'        => $this->bi('Setara ±200 karton master (20 pouch / karton)', 'Equivalent to ±200 master cartons (20 pouches / carton)'),
            'capacity_value'  => 50, 'capacity_unit' => 'ton', 'capacity_period' => 'month',
            'lead_time'       => $leadAgro,
            'is_featured'     => true, 'is_dummy' => false, 'status' => 'published', 'sort_order' => 3,
        ]);
        $p3->syncRelations([
            'specs' => [
                ['parameter' => $this->bi('Bahan',          'Ingredients'),    'value' => '100% Organic Palm Sugar (Gula Aren)', 'unit' => null],
                ['parameter' => $this->bi('Netto',          'Net Weight'),     'value' => '500',           'unit' => 'gr / pouch'],
                ['parameter' => $this->bi('Kadar Air',      'Moisture'),       'value' => '≤ 2.0',         'unit' => '%'],
                ['parameter' => $this->bi('Kemurnian',      'Purity'),         'value' => '≥ 85',          'unit' => '% (sukrosa)'],
                ['parameter' => $this->bi('Bentuk',         'Form'),           'value' => 'Granul / Granulated Semut', 'unit' => null],
                ['parameter' => $this->bi('Masa Simpan',    'Shelf Life'),     'value' => '18',            'unit' => 'bulan / months'],
                ['parameter' => $this->bi('Kualitas',       'Quality'),        'value' => '100% Natural · Unrefined · Low Glycemic', 'unit' => null],
            ],
            'customizations'    => $customSugar,
            'images'            => [
                ['path' => '/storage/uploads/products/gula-aren-palm-sugar.jpg'],
                ['path' => '/storage/uploads/products/palm-sugar-organik.jpg'],
            ],
            'packaging_ids'     => [$packSugar->id],
            'certification_ids' => [$cHalal->id, $cFood->id, $cCOA->id],
        ]);

        // ═════════════════════════════════════════════════════════════════════
        // 4. Cocopeat Block Premium
        // ═════════════════════════════════════════════════════════════════════
        $p4 = Product::create([
            'product_category_id' => $catCoco->id,
            'name'    => $this->bi('Cocopeat Block Premium', 'Cocopeat Block Premium'),
            'slug'    => 'cocopeat-block-premium',
            'origin'  => $this->bi('Indonesia', 'Indonesia'),
            'summary' => $this->bi(
                'Cocopeat blok premium 100% natural & organik. Terkompresi 5 kg (ekspansi ±80 L), washed low EC (<0.5 mS/cm), daya serap air tinggi.',
                'Premium 100% natural & organic cocopeat block. 5 kg compressed (±80 L expansion), washed low EC (<0.5 mS/cm), high water retention.'
            ),
            'description' => $this->bi(
                "Cocopeat Block Premium Tricoco adalah media tanam organik alami berkualitas tinggi yang diekstrak dari sabut kelapa Indonesia pilihan. Melalui proses pencucian (washing) intensif untuk menghilangkan kadar garam berlebih, pengeringan higienis, dan penyaringan partikel debu halus.\n\nMemiliki EC rendah (< 0.5 mS/cm) dan rentang pH ideal 5.5–6.5 yang aman untuk perkecambahan biji, hidroponik, perkebunan rumah kaca (greenhouse), dan lansekap. Setiap blok 5 kg terkompresi mampu berekspansi hingga ±80 liter media tanam gembur kaya oksigen.",
                "Tricoco Premium Cocopeat Block is a high-grade organic growing medium extracted from selected Indonesian coconut coir. Rigorously washed to leach excess salts, hygienically dried, and screened to remove fine dust.\n\nFeatures a low EC (< 0.5 mS/cm) and ideal pH range of 5.5–6.5, making it optimal for seed propagation, hydroponics, commercial greenhouses, and soil conditioning. Each compressed 5 kg block expands up to ±80 litres of aerated, moisture-retentive growing substrate."
            ),
            'moq_value'       => 10, 'moq_unit' => 'ton',
            'moq_note'        => $this->bi('Setara ±400 blok per kontainer 20 ft (tersusun di atas palet kayu ekspor)', 'Equivalent to ±400 blocks per 20 ft container (palletised)'),
            'capacity_value'  => 100, 'capacity_unit' => 'ton', 'capacity_period' => 'month',
            'lead_time'       => $leadAgro,
            'is_featured'     => true, 'is_dummy' => false, 'status' => 'published', 'sort_order' => 4,
        ]);
        $p4->syncRelations([
            'specs' => [
                ['parameter' => $this->bi('Bahan Baku',     'Raw Material'),   'value' => '100% Natural Coconut Coir', 'unit' => null],
                ['parameter' => $this->bi('Berat Blok',     'Block Weight'),   'value' => '5',             'unit' => 'kg / blok'],
                ['parameter' => $this->bi('Ekspansi',       'Expansion'),      'value' => '±75–80',        'unit' => 'liter / blok'],
                ['parameter' => $this->bi('Kadar Garam / EC','EC Level'),      'value' => '< 0.5',         'unit' => 'mS/cm (Washed & Low EC)'],
                ['parameter' => $this->bi('pH Level',       'pH Level'),       'value' => '5.5 – 6.5',     'unit' => null],
                ['parameter' => $this->bi('Kadar Air',      'Moisture'),       'value' => '< 18',          'unit' => '%'],
                ['parameter' => $this->bi('Daya Serap Air', 'Water Retention'),'value' => '8–9 × berat kering', 'unit' => null],
            ],
            'customizations'    => $customCoco,
            'images'            => [
                ['path' => '/storage/uploads/mockups/cocopeat-block.jpg'],
                ['path' => '/storage/uploads/products/cocopeat-premium.jpg'],
            ],
            'packaging_ids'     => [$packCoco->id, $packPP25->id],
            'certification_ids' => [$cPhyto->id, $cCOA->id],
        ]);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Export Destinations
    // ─────────────────────────────────────────────────────────────────────────
    private function destinations(): void
    {
        $dest = [
            // [en, id, pelabuhan tujuan, incoterms]
            ['United Arab Emirates', 'Uni Emirat Arab',   'Jebel Ali',    'FOB, CIF'],
            ['Saudi Arabia',         'Arab Saudi',         'Jeddah',       'FOB, CIF'],
            ['Kuwait',               'Kuwait',             'Shuwaikh',     'FOB, CIF'],
            ['Turkey',               'Turki',              'Mersin',       'FOB, CFR'],
            ['Germany',              'Jerman',             'Hamburg',      'FOB, CIF'],
            ['Netherlands',          'Belanda',            'Rotterdam',    'FOB, CIF'],
            ['Belgium',              'Belgia',             'Antwerp',      'FOB, CIF'],
            ['Poland',               'Polandia',           'Gdańsk',       'FOB, CFR'],
            ['United Kingdom',       'Inggris',            'Felixstowe',   'FOB, CIF'],
            ['South Korea',          'Korea Selatan',      'Busan',        'FOB, CFR'],
            ['Japan',                'Jepang',             'Osaka',        'FOB, CIF'],
            ['Australia',            'Australia',          'Melbourne',    'FOB, CIF'],
            ['Morocco',              'Maroko',             'Casablanca',   'FOB, CFR'],
            ['Spain',                'Spanyol',            'Valencia',     'FOB, CIF'],
            ['United States',        'Amerika Serikat',    'Los Angeles',  'FOB'],
        ];
        foreach ($dest as $i => [$en, $id, $port, $inco]) {
            ExportDestination::create([
                'country'    => $this->bi($id, $en),
                'port'       => $port,
                'incoterms'  => $inco,
                'sort_order' => $i + 1,
            ]);
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Blog
    // ─────────────────────────────────────────────────────────────────────────
    private function blog(): void
    {
        $news    = PostCategory::create(['name' => $this->bi('Berita', 'News'),                     'slug' => 'news',             'sort_order' => 1]);
        $insight = PostCategory::create(['name' => $this->bi('Wawasan Industri', 'Industry Insight'), 'slug' => 'industry-insight', 'sort_order' => 2]);
        $guide   = PostCategory::create(['name' => $this->bi('Panduan Buyer', 'Buyer Guide'),        'slug' => 'buyer-guide',      'sort_order' => 3]);

        $posts = [
            [$insight, 'mengapa-briket-tempurung-kelapa-unggul',
                'Mengapa Briket Tempurung Kelapa Lebih Unggul dari Briket Kayu Biasa',
                'Why Coconut Shell Briquettes Outperform Regular Wood Briquettes',
                "Briket tempurung kelapa semakin diminati buyer shisha dan BBQ global karena beberapa keunggulan teknis dibanding briket kayu biasa.\n\n## Kadar Abu Lebih Rendah\n\nBriket tempurung kelapa menghasilkan kadar abu di bawah 3%, sementara briket kayu biasa bisa mencapai 8–12%. Ini penting untuk pasar shisha karena abu yang berlebihan mengganggu pengalaman merokok.\n\n## Waktu Bakar Lebih Panjang\n\nDengan nilai kalor 7.000–7.500 kcal/kg, briket tempurung kelapa mampu bertahan 90–120 menit per sesi, dibandingkan 45–60 menit untuk briket kayu standar.\n\n## Hampir Tanpa Asap\n\nProses karbonisasi yang sempurna menghasilkan briket dengan kandungan volatil rendah, sehingga hampir tidak berasap saat dibakar – faktor kunci untuk pengalaman shisha yang nyaman.",
                "Coconut shell briquettes are increasingly preferred by global shisha and BBQ buyers due to several technical advantages over regular wood briquettes.\n\n## Lower Ash Content\n\nCoconut shell briquettes produce ash content below 3%, while regular wood briquettes can reach 8–12%. This is critical for the shisha market as excess ash disrupts the smoking experience.\n\n## Longer Burn Time\n\nWith a calorific value of 7,000–7,500 kcal/kg, coconut shell briquettes last 90–120 minutes per session, compared to 45–60 minutes for standard wood briquettes.\n\n## Virtually Smoke-Free\n\nComplete carbonisation results in briquettes with low volatile content, producing virtually no smoke when lit – a key factor for a comfortable shisha experience."],

            [$guide, 'cara-memesan-briket-ekspor-dari-indonesia',
                'Panduan Lengkap: Cara Memesan Briket Ekspor dari Indonesia',
                'Complete Guide: How to Order Export Briquettes from Indonesia',
                "Memesan briket ekspor dari Indonesia tidak harus rumit. Berikut langkah-langkah yang kami rekomendasikan.\n\n## 1. Tentukan Spesifikasi\n\nPilih bentuk (cube/hex/finger/dome/pillow), ukuran, dan kemasan yang Anda butuhkan. Hubungi tim kami untuk konsultasi gratis.\n\n## 2. Minta Sampel\n\nKami menyediakan sampel gratis untuk buyer terverifikasi. Ongkos pengiriman sampel ditanggung buyer. Waktu pengiriman sampel 5–7 hari kerja.\n\n## 3. PO dan Pembayaran\n\nSetelah sampel disetujui, kirim Purchase Order resmi. Pembayaran: 30% T/T di muka, sisa sebelum pengiriman.\n\n## 4. Produksi dan QC\n\nLead time 14–21 hari kerja. Kami menyediakan COA dan foto produksi untuk setiap batch.\n\n## 5. Pengiriman\n\nKami urus dokumen ekspor lengkap: Invoice, Packing List, COO, COA, Bill of Lading.",
                "Ordering export briquettes from Indonesia doesn't have to be complicated. Here are the steps we recommend.\n\n## 1. Define Your Specifications\n\nChoose the shape (cube/hex/finger/dome/pillow), size, and packaging you need. Contact our team for a free consultation.\n\n## 2. Request Samples\n\nWe provide free samples for verified buyers. Sample shipping cost is borne by the buyer. Sample delivery time is 5–7 working days.\n\n## 3. PO and Payment\n\nAfter sample approval, send a formal Purchase Order. Payment: 30% T/T in advance, balance before shipment.\n\n## 4. Production and QC\n\nLead time 14–21 working days. We provide COA and production photos for every batch.\n\n## 5. Shipment\n\nWe handle complete export documentation: Invoice, Packing List, COO, COA, Bill of Lading."],

            [$news, 'tricoco-perluas-ekspor-ke-15-negara-baru',
                'Tricoco Perluas Jangkauan Ekspor ke 25+ Negara di 2025',
                'Tricoco Expands Export Reach to 25+ Countries in 2025',
                "Kami dengan bangga mengumumkan bahwa pada tahun 2025, Tricoco telah berhasil memperluas jangkauan ekspor ke lebih dari 25 negara, termasuk pasar baru di Eropa Timur, Afrika Utara, dan Amerika.\n\nPertumbuhan ini didorong oleh peningkatan kapasitas produksi, penambahan lini cocopeat dan gula merah, serta kepercayaan buyer internasional yang terus berkembang.\n\nTerima kasih kepada seluruh mitra dan buyer yang telah mempercayai Tricoco sebagai pemasok mereka.",
                "We are proud to announce that in 2025, Tricoco has successfully expanded its export reach to more than 25 countries, including new markets in Eastern Europe, North Africa, and the Americas.\n\nThis growth has been driven by increased production capacity, the addition of cocopeat and brown sugar lines, and growing trust from international buyers.\n\nThank you to all partners and buyers who have trusted Tricoco as their supplier."],
        ];

        $covers = [
            '/storage/uploads/products/shisha-briquette-finger.jpg',
            '/storage/uploads/mockups/pack-master-carton-10kg.jpg',
            '/storage/uploads/products/bbq-briquette-hexagonal.jpg',
        ];

        foreach ($posts as $i => [$cat, $slug, $tId, $tEn, $cId, $cEn]) {
            Post::create([
                'post_category_id' => $cat->id,
                'slug'             => $slug,
                'title'            => $this->bi($tId, $tEn),
                'cover_image'      => $covers[$i] ?? null,
                'excerpt'          => $this->bi(mb_substr(strtok($cId, "\n"), 0, 180), mb_substr(strtok($cEn, "\n"), 0, 180)),
                'content'          => $this->bi($cId, $cEn),
                'status'           => 'published',
                'published_at'     => now()->subDays(($i + 1) * 10),
            ]);
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Gallery
    // ─────────────────────────────────────────────────────────────────────────
    private function gallery(): void
    {
        foreach ([
            ['Pabrik & Fasilitas', 'Factory & Facilities', 'factory'],
            ['Produk',              'Products',             'products'],
            ['Pengemasan',          'Packaging',            'packaging'],
            ['Pengiriman',          'Shipping',             'shipping'],
            ['Kebun & Petani',      'Farm & Farmers',       'farm'],
        ] as $i => [$id, $en, $slug]) {
            $album = GalleryAlbum::create(['name' => $this->bi($id, $en), 'slug' => $slug, 'sort_order' => $i + 1]);
            $album->syncRelations(['items' => array_map(
                fn ($n) => ['type' => 'image', 'path' => null, 'caption' => $this->bi("$id $n", "$en $n")],
                range(1, 4)
            )]);
        }
    }
}


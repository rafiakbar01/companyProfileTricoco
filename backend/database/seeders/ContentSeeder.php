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

/**
 * DATA DUMMY untuk development. Semua angka, nama sertifikat, dan teks hanyalah contoh
 * dan harus diganti lewat admin panel sebelum go-live.
 */
class ContentSeeder extends Seeder
{
    private function bi(string $id, ?string $en = null): array
    {
        return ['id' => $id, 'en' => $en ?? $id];
    }

    public function run(): void
    {
        if (Product::exists()) {
            $this->command?->info('Konten sudah ada, seeding konten dilewati.');
            return;
        }

        $this->settings();

        /* Banner */
        Banner::create([
            'title' => $this->bi('Briket Premium untuk Pasar Dunia', 'Premium Charcoal Briquettes for the World Market'),
            'subtitle' => $this->bi('Pemasok briket shisha dan BBQ dengan kualitas konsisten, kapasitas besar, dan siap ekspor.', 'Supplier of shisha and BBQ briquettes with consistent quality, high capacity, and export readiness.'),
            'cta_label' => $this->bi('Lihat Produk', 'View Products'), 'cta_link' => '/products', 'sort_order' => 1,
        ]);
        Banner::create([
            'title' => $this->bi('Dari Produksi hingga Pengiriman', 'From Production to Shipment'),
            'subtitle' => $this->bi('Kemasan custom, private label, dan dokumen ekspor lengkap.', 'Custom packaging, private label, and complete export documents.'),
            'cta_label' => $this->bi('Minta Penawaran', 'Request Quote'), 'cta_link' => '/contact', 'sort_order' => 2,
        ]);

        /* Kategori */
        $shisha = ProductCategory::create(['name' => $this->bi('Shisha', 'Shisha'), 'slug' => 'shisha', 'sort_order' => 1,
            'description' => $this->bi('Briket tempurung kelapa untuk shisha/hookah.', 'Coconut shell briquettes for shisha/hookah.')]);
        $bbq = ProductCategory::create(['name' => $this->bi('BBQ', 'BBQ'), 'slug' => 'bbq', 'sort_order' => 2,
            'description' => $this->bi('Briket untuk panggangan dan barbekyu.', 'Briquettes for grilling and barbecue.')]);

        /* Kemasan */
        $pack10 = Packaging::create(['name' => $this->bi('Master Carton 10 kg', 'Master Carton 10 kg'), 'material' => $this->bi('Karton 5 lapis', '5-ply corrugated carton'),
            'size' => '10 kg', 'dimension' => '40 x 30 x 25 cm', 'sort_order' => 1,
            'description' => $this->bi('Kemasan ekspor standar, cocok untuk pengiriman kontainer.', 'Standard export packaging, suitable for container shipment.')]);
        $pack1 = Packaging::create(['name' => $this->bi('Retail Box 1 kg', 'Retail Box 1 kg'), 'material' => $this->bi('Karton cetak penuh warna', 'Full-colour printed carton'),
            'size' => '1 kg', 'dimension' => '20 x 15 x 10 cm', 'sort_order' => 2,
            'description' => $this->bi('Kemasan ritel dengan desain brand custom.', 'Retail packaging with custom brand design.')]);
        $pack25 = Packaging::create(['name' => $this->bi('Karung PP 25 kg', 'PP Bag 25 kg'), 'material' => $this->bi('Polypropylene anyam', 'Woven polypropylene'),
            'size' => '25 kg', 'dimension' => '60 x 40 cm', 'sort_order' => 3,
            'description' => $this->bi('Kemasan curah untuk BBQ dengan volume besar.', 'Bulk packaging for high-volume BBQ orders.')]);

        /* Sertifikasi (dummy) */
        $c1 = Certification::create(['name' => 'ISO 9001:2015', 'issuer' => 'Contoh / Dummy', 'number' => 'DUMMY-0001', 'valid_until' => '2028-12-31', 'sort_order' => 1]);
        $c2 = Certification::create(['name' => 'Phytosanitary Certificate', 'issuer' => 'Contoh / Dummy', 'number' => 'DUMMY-0002', 'sort_order' => 2]);
        $c3 = Certification::create(['name' => 'Lab Test Report', 'issuer' => 'Contoh / Dummy', 'number' => 'DUMMY-0003', 'sort_order' => 3]);

        /* Produk */
        $custom = [
            ['text' => $this->bi('Ukuran dan bentuk sesuai permintaan', 'Size and shape on request')],
            ['text' => $this->bi('Logo/brand dicetak pada kemasan', 'Logo/brand printed on packaging')],
            ['text' => $this->bi('Private label', 'Private label')],
        ];
        $leadTime = $this->bi('14–21 hari kerja setelah PO dan pembayaran', '14–21 working days after PO and payment');
        $products = [
            [$shisha, 'shisha-cube-25mm', 'Shisha Cube 25 mm', 'Shisha Cube 25 mm', 'Sumatera, Indonesia', 'Sumatra, Indonesia', 20, 100, true,
                'Briket kubus tempurung kelapa, bakar lama dan minim abu.', 'Coconut shell cube briquette with long burn time and low ash.',
                [['Ukuran', 'Size', '25 x 25 x 25', 'mm'], ['Kadar air', 'Moisture', '< 5', '%'], ['Kadar abu', 'Ash content', '< 3', '%'],
                 ['Nilai kalori', 'Calorific value', '7000–7500', 'kcal/kg'], ['Waktu bakar', 'Burning time', '90–120', 'menit'], ['Karbon tetap', 'Fixed carbon', '> 75', '%']],
                [$pack1, $pack10], [$c1, $c2, $c3]],
            [$shisha, 'shisha-hexagon-flat', 'Shisha Hexagon Flat', 'Shisha Hexagon Flat', 'Sumatera, Indonesia', 'Sumatra, Indonesia', 20, 60, true,
                'Briket heksagonal pipih, panas stabil dan hampir tanpa asap.', 'Flat hexagonal briquette with stable heat and almost no smoke.',
                [['Ukuran', 'Size', '28 x 28 x 15', 'mm'], ['Kadar air', 'Moisture', '< 5', '%'], ['Kadar abu', 'Ash content', '< 3', '%'],
                 ['Nilai kalori', 'Calorific value', '7000–7400', 'kcal/kg'], ['Waktu bakar', 'Burning time', '60–90', 'menit']],
                [$pack1, $pack10], [$c1, $c3]],
            [$bbq, 'bbq-hexagonal-briquette', 'BBQ Hexagonal Briquette', 'BBQ Hexagonal Briquette', 'Kalimantan, Indonesia', 'Kalimantan, Indonesia', 25, 300, true,
                'Briket heksagonal berlubang untuk panggangan, api stabil dan tahan lama.', 'Hollow hexagonal briquette for grilling with stable, long-lasting fire.',
                [['Diameter', 'Diameter', '40–50', 'mm'], ['Panjang', 'Length', '40–50', 'mm'], ['Kadar air', 'Moisture', '< 6', '%'],
                 ['Kadar abu', 'Ash content', '< 5', '%'], ['Nilai kalori', 'Calorific value', '6800–7200', 'kcal/kg'], ['Waktu bakar', 'Burning time', '3–4', 'jam']],
                [$pack10, $pack25], [$c1, $c2]],
            [$bbq, 'bbq-pillow-briquette', 'BBQ Pillow Briquette', 'BBQ Pillow Briquette', 'Jawa, Indonesia', 'Java, Indonesia', 25, 200, false,
                'Briket bantal ekonomis untuk pemakaian restoran dan rumah tangga.', 'Economical pillow briquette for restaurant and home use.',
                [['Ukuran', 'Size', '50 x 40 x 25', 'mm'], ['Kadar air', 'Moisture', '< 7', '%'], ['Kadar abu', 'Ash content', '< 6', '%'],
                 ['Nilai kalori', 'Calorific value', '6500–7000', 'kcal/kg'], ['Waktu bakar', 'Burning time', '2–3', 'jam']],
                [$pack10, $pack25], [$c2, $c3]],
            [$bbq, 'bbq-coconut-premium', 'BBQ Coconut Premium', 'BBQ Coconut Premium', 'Sulawesi, Indonesia', 'Sulawesi, Indonesia', 20, 150, false,
                'Briket tempurung kelapa premium untuk panggangan restoran.', 'Premium coconut shell briquette for restaurant-grade grilling.',
                [['Ukuran', 'Size', '30 x 30 x 30', 'mm'], ['Kadar air', 'Moisture', '< 5', '%'], ['Kadar abu', 'Ash content', '< 3', '%'],
                 ['Nilai kalori', 'Calorific value', '7200–7600', 'kcal/kg'], ['Waktu bakar', 'Burning time', '3–5', 'jam']],
                [$pack10, $pack1], [$c1, $c2, $c3]],
        ];

        foreach ($products as $i => [$cat, $slug, $nId, $nEn, $oId, $oEn, $moq, $cap, $featured, $sId, $sEn, $specs, $packs, $certs]) {
            $p = Product::create([
                'product_category_id' => $cat->id, 'name' => $this->bi($nId, $nEn), 'slug' => $slug,
                'origin' => $this->bi($oId, $oEn), 'summary' => $this->bi($sId, $sEn),
                'description' => $this->bi($sId . ' (Data contoh/dummy.)', $sEn . ' (Sample/dummy data.)'),
                'moq_value' => $moq, 'moq_unit' => 'ton', 'moq_note' => $this->bi('Setara 1 kontainer 20 ft', 'Equivalent to one 20 ft container'),
                'capacity_value' => $cap, 'capacity_unit' => 'ton', 'capacity_period' => 'month',
                'lead_time' => $leadTime, 'is_featured' => $featured, 'is_dummy' => true, 'status' => 'published', 'sort_order' => $i + 1,
            ]);
            $p->syncRelations([
                'specs' => array_map(fn ($s) => ['parameter' => $this->bi($s[0], $s[1]), 'value' => $s[2], 'unit' => $s[3]], $specs),
                'customizations' => $custom,
                'packaging_ids' => array_map(fn ($x) => $x->id, $packs),
                'certification_ids' => array_map(fn ($x) => $x->id, $certs),
            ]);
        }

        /* Tujuan ekspor (dummy) */
        $dest = [
            ['United Arab Emirates', 'Uni Emirat Arab', 'Jebel Ali'], ['Saudi Arabia', 'Arab Saudi', 'Jeddah'],
            ['Turkey', 'Turki', 'Mersin'], ['Germany', 'Jerman', 'Hamburg'],
            ['Netherlands', 'Belanda', 'Rotterdam'], ['South Korea', 'Korea Selatan', 'Busan'],
        ];
        foreach ($dest as $i => [$en, $id, $port]) {
            ExportDestination::create(['country' => $this->bi($id, $en), 'port' => $port, 'incoterms' => 'FOB, CIF', 'sort_order' => $i + 1]);
        }

        /* Blog */
        $news = PostCategory::create(['name' => $this->bi('Berita', 'News'), 'slug' => 'news', 'sort_order' => 1]);
        $insight = PostCategory::create(['name' => $this->bi('Wawasan Industri', 'Industry Insight'), 'slug' => 'industry-insight', 'sort_order' => 2]);
        $posts = [
            [$insight, 'mengapa-briket-tempurung-kelapa-unggul', 'Mengapa Briket Tempurung Kelapa Unggul', 'Why Coconut Shell Briquettes Stand Out',
                "Briket tempurung kelapa dikenal karena kadar abu yang rendah dan waktu bakar yang panjang.\n\n## Keunggulan utama\n\n- Panas stabil dan konsisten\n- Hampir tanpa asap dan bau\n- Ramah lingkungan karena memanfaatkan limbah kelapa\n\nArtikel ini adalah contoh (dummy).",
                "Coconut shell briquettes are known for their low ash content and long burning time.\n\n## Key advantages\n\n- Stable and consistent heat\n- Almost no smoke or odour\n- Eco-friendly as it reuses coconut waste\n\nThis article is a sample (dummy)."],
            [$news, 'kami-siap-memenuhi-pesanan-ekspor', 'Kami Siap Memenuhi Pesanan Ekspor', 'We Are Ready for Export Orders',
                "Kapasitas produksi kami terus berkembang untuk melayani permintaan pasar internasional.\n\nArtikel ini adalah contoh (dummy).",
                "Our production capacity keeps growing to serve international market demand.\n\nThis article is a sample (dummy)."],
            [$insight, 'tips-memilih-briket-bbq', 'Tips Memilih Briket untuk BBQ', 'Tips for Choosing BBQ Briquettes',
                "Perhatikan kadar air, kadar abu, dan nilai kalori saat memilih briket untuk panggangan.\n\nArtikel ini adalah contoh (dummy).",
                "Pay attention to moisture, ash content, and calorific value when choosing briquettes for grilling.\n\nThis article is a sample (dummy)."],
        ];
        foreach ($posts as $i => [$cat, $slug, $tId, $tEn, $cId, $cEn]) {
            Post::create([
                'post_category_id' => $cat->id, 'slug' => $slug, 'title' => $this->bi($tId, $tEn),
                'excerpt' => $this->bi(mb_substr(strtok($cId, "\n"), 0, 160), mb_substr(strtok($cEn, "\n"), 0, 160)),
                'content' => $this->bi($cId, $cEn), 'status' => 'published', 'published_at' => now()->subDays(($i + 1) * 7),
            ]);
        }

        /* Galeri (tanpa gambar: frontend menampilkan placeholder brand) */
        foreach ([['Pabrik', 'Factory', 'factory'], ['Produk', 'Products', 'products'], ['Pengemasan', 'Packaging', 'packaging'], ['Pengiriman', 'Shipping', 'shipping']] as $i => [$id, $en, $slug]) {
            $album = GalleryAlbum::create(['name' => $this->bi($id, $en), 'slug' => $slug, 'sort_order' => $i + 1]);
            $album->syncRelations(['items' => array_map(
                fn ($n) => ['type' => 'image', 'path' => null, 'caption' => $this->bi("$id $n", "$en $n")],
                range(1, 6)
            )]);
        }
    }

    private function settings(): void
    {
        $set = fn (string $k, array $v) => SiteSetting::updateOrCreate(['key' => $k], ['value' => $v]);

        $set('general', [
            'site_name' => 'Briket Company',
            'tagline' => $this->bi('Briket premium untuk pasar dunia', 'Premium charcoal briquettes for the world market'),
            'logo' => null, 'favicon' => null,
        ]);

        $set('company', [
            'headline' => $this->bi('Briket Berkualitas, Mitra yang Dapat Diandalkan', 'Quality Briquettes, a Reliable Partner'),
            'intro' => $this->bi(
                "Briket Company adalah produsen briket arang untuk kebutuhan shisha dan BBQ yang melayani pasar domestik dan internasional.\n\nKami berkomitmen menjaga kualitas yang konsisten, pengiriman tepat waktu, dan komunikasi yang transparan. (Teks contoh/dummy.)",
                "Briket Company is a charcoal briquette manufacturer for shisha and BBQ, serving domestic and international markets.\n\nWe are committed to consistent quality, on-time delivery, and transparent communication. (Sample/dummy text.)"
            ),
            'vision' => $this->bi('Menjadi pemasok briket pilihan dunia dengan kualitas dan integritas terbaik.', 'To be the world’s preferred briquette supplier with the best quality and integrity.'),
            'mission' => [
                $this->bi('Menghasilkan briket berkualitas tinggi secara konsisten.', 'Consistently produce high-quality briquettes.'),
                $this->bi('Memberikan layanan ekspor yang cepat, tepat, dan transparan.', 'Provide fast, accurate, and transparent export service.'),
                $this->bi('Menjaga keberlanjutan dengan memanfaatkan limbah biomassa.', 'Stay sustainable by utilising biomass waste.'),
            ],
            'history' => $this->bi('Berdiri sejak tahun 2015 dan terus berkembang bersama mitra di berbagai negara. (Contoh/dummy.)', 'Founded in 2015 and growing together with partners across countries. (Sample/dummy.)'),
            'founded_year' => '2015',
            'image' => null,
            'values' => [
                ['title' => $this->bi('Kualitas', 'Quality'), 'text' => $this->bi('Kontrol mutu di setiap tahap produksi.', 'Quality control at every production stage.')],
                ['title' => $this->bi('Integritas', 'Integrity'), 'text' => $this->bi('Transparan dalam spesifikasi dan harga.', 'Transparent in specifications and pricing.')],
                ['title' => $this->bi('Keberlanjutan', 'Sustainability'), 'text' => $this->bi('Memanfaatkan limbah menjadi produk bernilai.', 'Turning waste into valuable products.')],
            ],
        ]);

        $set('capacity', [
            'description' => $this->bi('Fasilitas produksi kami dirancang untuk volume besar dengan kualitas yang tetap terjaga. (Angka contoh/dummy.)', 'Our production facility is designed for large volumes while keeping quality consistent. (Sample/dummy figures.)'),
            'stats' => [
                ['label' => $this->bi('Kapasitas per Bulan', 'Monthly Capacity'), 'value' => '500 Ton'],
                ['label' => $this->bi('Lini Produksi', 'Production Lines'), 'value' => '6'],
                ['label' => $this->bi('Negara Tujuan', 'Export Countries'), 'value' => '20+'],
                ['label' => $this->bi('Tahun Pengalaman', 'Years of Experience'), 'value' => '10+'],
            ],
            'lines' => [
                ['name' => $this->bi('Lini Shisha', 'Shisha Line'), 'description' => $this->bi('Pencetakan kubus dan heksagon presisi.', 'Precision cube and hexagon pressing.')],
                ['name' => $this->bi('Lini BBQ', 'BBQ Line'), 'description' => $this->bi('Produksi briket volume tinggi.', 'High-volume briquette production.')],
                ['name' => $this->bi('Pengeringan & QC', 'Drying & QC'), 'description' => $this->bi('Pengeringan terkontrol dan uji laboratorium.', 'Controlled drying and lab testing.')],
            ],
            'gallery' => [],
        ]);

        $set('packaging', [
            'intro' => $this->bi('Pilihan kemasan untuk kebutuhan ritel maupun curah.', 'Packaging options for retail and bulk needs.'),
            'private_label' => $this->bi('Kami melayani private label dan desain kemasan custom sesuai brand Anda.', 'We offer private label and custom packaging design for your brand.'),
        ]);

        $set('moq', [
            'note' => $this->bi('MOQ berlaku per produk dan dapat dinegosiasikan untuk pesanan berulang.', 'MOQ applies per product and is negotiable for repeat orders.'),
            'terms' => [
                $this->bi('Pembayaran: T/T atau L/C (contoh).', 'Payment: T/T or L/C (sample).'),
                $this->bi('Pesanan campuran diperbolehkan dalam satu kontainer.', 'Mixed items are allowed in one container.'),
                $this->bi('Sampel tersedia atas permintaan.', 'Samples are available on request.'),
            ],
        ]);

        $set('export', [
            'description' => $this->bi('Kami berpengalaman mengekspor ke berbagai negara dengan dokumen lengkap dan pengiriman terjadwal.', 'We are experienced in exporting to many countries with complete documents and scheduled shipments.'),
            'loading_port' => 'Tanjung Priok, Jakarta',
            'incoterms' => [['name' => 'FOB'], ['name' => 'CFR'], ['name' => 'CIF']],
            'documents' => [
                ['title' => $this->bi('Commercial Invoice & Packing List', 'Commercial Invoice & Packing List')],
                ['title' => $this->bi('Certificate of Origin (COO)', 'Certificate of Origin (COO)')],
                ['title' => $this->bi('Phytosanitary Certificate', 'Phytosanitary Certificate')],
                ['title' => $this->bi('Bill of Lading', 'Bill of Lading')],
            ],
        ]);

        $set('contact', [
            'address' => $this->bi('Jl. Contoh No. 1, Kota Contoh, Indonesia (dummy)', 'Jl. Contoh No. 1, Sample City, Indonesia (dummy)'),
            'email' => 'info@briketcompany.test', 'phone' => '+62 000 0000 0000', 'whatsapp' => '620000000000',
            'hours' => $this->bi('Senin–Jumat, 08.00–17.00 WIB', 'Mon–Fri, 08:00–17:00 (WIB)'),
            'map_embed' => '', 'instagram' => '', 'facebook' => '', 'linkedin' => '', 'notify_email' => '',
        ]);
    }
}

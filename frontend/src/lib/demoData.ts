import type {
  Album,
  Banner,
  Category,
  Certification,
  Destination,
  Inquiry,
  Packaging,
  Paginated,
  Post,
  PostCategory,
  Product,
  Settings,
} from '../types'

const demoSettings: Settings = {
  general: {
    site_name: 'TriCoco Nusantara',
    tagline: {
      id: 'Produsen & Eksportir Briket Tempurung Kelapa Premium Indonesia',
      en: 'Indonesian Premium Coconut Shell Briquette Manufacturer & Exporter',
    },
    logo: '/tricoco-logo.png',
    favicon: '/favicon.png',
  },
  company: {
    headline: {
      id: 'Energi Bersih dari Kelapa Indonesia untuk Pasar Global',
      en: 'Clean Energy from Indonesian Coconuts for the Global Market',
    },
    intro: {
      id: 'TriCoco Nusantara memproduksi briket arang tempurung kelapa berkualitas ekspor dengan kadar abu rendah, nilai kalor tinggi, dan kontrol mutu ketat di setiap batch pengiriman.',
      en: 'TriCoco Nusantara manufactures export-grade coconut shell charcoal briquettes with low ash content, high calorific value, and strict quality control in every shipment batch.',
    },
    vision: {
      id: 'Menjadi mitra manufaktur briket kelapa paling andal bagi distributor shisha, BBQ, dan industri kuliner di seluruh dunia.',
      en: 'To become the most reliable coconut briquette manufacturing partner for shisha, BBQ, and culinary distributors worldwide.',
    },
    mission: [
      {
        id: 'Menjaga konsistensi kadar abu < 2.5% dan waktu bakar 90–120 menit melalui seleksi bahan baku tempurung kelapa tua.',
        en: 'Maintain consistent ash content < 2.5% and 90–120 minutes burning time through mature coconut shell selection.',
      },
      {
        id: 'Menyediakan layanan OEM / Private Label dengan standar kemasan ekspor siap jual.',
        en: 'Provide OEM / Private Label services with retail-ready export packaging standards.',
      },
      {
        id: 'Memastikan ketepatan jadwal produksi dan kelengkapan dokumen ekspor (COA, MSDS, SHT, Phytosanitary).',
        en: 'Ensure on-time production schedules and complete export documentation (COA, MSDS, SHT, Phytosanitary).',
      },
    ],
    history: {
      id: 'Berawal dari sentra pengolahan kelapa di Jawa Tengah dan Sumatera, kami membangun lini produksi terintegrasi mulai dari karbonisasi, pengayakan, pencampuran, pencetakan presisi, hingga pengeringan oven terkendali.',
      en: 'Starting from coconut processing hubs in Central Java and Sumatra, we built an integrated production line covering carbonization, sieving, mixing, precision molding, and controlled oven drying.',
    },
    founded_year: '2018',
    image: '/uploads/products/shisha-charcoal-cubes.jpg',
    values: [
      {
        title: { id: 'Konsistensi Mutu', en: 'Consistent Quality' },
        text: { id: 'Uji laboratorium kadar air, abu, dan drop test sebelum kontainer dimuat.', en: 'Laboratory testing for moisture, ash, and drop test before container loading.' },
      },
      {
        title: { id: '100% Alami', en: '100% Natural' },
        text: { id: 'Tanpa bahan kimia tambahan, hanya tempurung kelapa pilihan dan pengikat tapioka alami.', en: 'Zero chemical additives, only selected coconut shells and natural tapioca binder.' },
      },
      {
        title: { id: 'Kapasitas Terukur', en: 'Scalable Capacity' },
        text: { id: 'Siap memenuhi kontrak rutin FCL 20ft maupun 40ft HQ setiap bulan.', en: 'Ready to fulfill recurring monthly 20ft and 40ft HQ FCL contracts.' },
      },
    ],
  },
  capacity: {
    description: {
      id: 'Fasilitas produksi kami beroperasi dengan dua lini pencetakan otomatis dan ruang oven pengering berkapasitas besar untuk menjaga kestabilan pasokan sepanjang tahun.',
      en: 'Our production facility operates dual automated molding lines and high-capacity drying ovens to maintain year-round supply stability.',
    },
    stats: [
      { label: { id: 'Kapasitas Bulanan', en: 'Monthly Capacity' }, value: '180 MT' },
      { label: { id: 'Lini Produksi', en: 'Production Lines' }, value: '4 Lines' },
      { label: { id: 'Lead Time Rata-rata', en: 'Average Lead Time' }, value: '14–21 Days' },
      { label: { id: 'Negara Tujuan', en: 'Export Countries' }, value: '18+' },
    ],
    lines: [
      {
        name: { id: 'Lini Shisha / Hookah Precision Cube', en: 'Shisha / Hookah Precision Cube Line' },
        description: { id: 'Kapasitas 110 MT/bulan untuk ukuran kubus 25×25×25 mm, 26 mm, 27 mm, dan hex/finger.', en: '110 MT/month capacity for 25×25×25 mm, 26 mm, 27 mm cubes, and hex/finger shapes.' },
      },
      {
        name: { id: 'Lini BBQ & Restoran', en: 'BBQ & Restaurant Line' },
        description: { id: 'Kapasitas 70 MT/bulan untuk bentuk pillow, hexagonal berlubang, dan silinder.', en: '70 MT/month capacity for pillow, hollow hexagonal, and cylinder briquettes.' },
      },
    ],
    gallery: [
      { path: '/uploads/products/shisha-briquette-cube.jpg' },
      { path: '/uploads/products/bbq-briquette-hexagonal.jpg' },
      { path: '/uploads/mockups/pack-master-carton-10kg.jpg' },
    ],
  },
  packaging: {
    intro: {
      id: 'Kami menyediakan opsi kemasan standar pabrik maupun OEM / Private Label dengan desain custom merek Anda sendiri.',
      en: 'We offer both factory-standard packaging and OEM / Private Label options featuring your own custom brand design.',
    },
    private_label: {
      id: 'Minimum pemesanan untuk kemasan Private Label (inner box full-color + master carton) mulai dari 1 kontainer 20ft (sekitar 18–20 MT). Tim kami membantu penyesuaian template cetak hingga persetujuan proof.',
      en: 'Minimum order for Private Label packaging (full-color inner box + master carton) starts from 1×20ft container (approx. 18–20 MT). Our team assists with print template adaptation through final proof approval.',
    },
  },
  moq: {
    note: {
      id: 'MOQ standar ekspor adalah 1×20ft FCL. Untuk uji coba sampel (1–5 kg), pengiriman dapat dilakukan melalui kurir udara internasional.',
      en: 'Standard export MOQ is 1×20ft FCL. For sample evaluation (1–5 kg), international air courier shipping is available.',
    },
    terms: [
      { id: 'T/T (Telegraphic Transfer): DP 50% saat PO, pelunasan 50% terhadap salinan B/L.', en: 'T/T (Telegraphic Transfer): 50% deposit upon PO, 50% balance against copy of B/L.' },
      { id: 'L/C at Sight (Irrevocable) tersedia untuk kontrak tahunan dan kontainer 40ft HQ.', en: 'Irrevocable L/C at Sight available for annual contracts and 40ft HQ shipments.' },
      { id: 'Incoterm fleksibel: FOB Tanjung Emas / Tanjung Priok, CNF, atau CIF pelabuhan tujuan.', en: 'Flexible Incoterms: FOB Tanjung Emas / Tanjung Priok, CNF, or CIF destination port.' },
    ],
  },
  export: {
    description: {
      id: 'Seluruh pengiriman ekspor ditangani oleh tim logistik berpengalaman dengan dokumen kepabeanan dan sertifikasi keselamatan kargo laut (DG/Non-DG handling) yang lengkap.',
      en: 'All export shipments are handled by an experienced logistics team with complete customs documentation and sea-cargo safety certifications.',
    },
    loading_port: 'Tanjung Emas (Semarang) & Tanjung Priok (Jakarta), Indonesia',
    incoterms: [{ name: 'FOB' }, { name: 'CNF / CFR' }, { name: 'CIF' }],
    documents: [
      { title: { id: 'Commercial Invoice & Packing List', en: 'Commercial Invoice & Packing List' } },
      { title: { id: 'Bill of Lading (B/L)', en: 'Bill of Lading (B/L)' } },
      { title: { id: 'Certificate of Origin (COO / Form E / Form D)', en: 'Certificate of Origin (COO)' } },
      { title: { id: 'Certificate of Analysis (COA) & MSDS', en: 'Certificate of Analysis (COA) & MSDS' } },
      { title: { id: 'Self-Heating Test (SHT) Report', en: 'Self-Heating Test (SHT) Report' } },
      { title: { id: 'Phytosanitary & Fumigation Certificate', en: 'Phytosanitary & Fumigation Certificate' } },
    ],
  },
  contact: {
    address: {
      id: 'Jl. Industri Raya No. 88, Kawasan Industri Terboyo, Semarang, Jawa Tengah, Indonesia',
      en: 'Jl. Industri Raya No. 88, Terboyo Industrial Park, Semarang, Central Java, Indonesia',
    },
    email: 'export@tricoconusantara.demo',
    phone: '+62 24 7654 3210',
    whatsapp: '6281234567890',
    hours: {
      id: 'Senin – Sabtu, 08.00 – 17.00 WIB (GMT+7)',
      en: 'Monday – Saturday, 08:00 – 17:00 WIB (GMT+7)',
    },
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
  },
}

const categories: Category[] = [
  { id: 1, name: { id: 'Briket Shisha / Hookah', en: 'Shisha / Hookah Briquettes' }, slug: 'shisha-briquettes', description: { id: 'Briket kubus, hex, dan finger premium bebas bau dan minim abu.', en: 'Odorless, ultra-low ash cube, hex, and finger briquettes.' }, sort_order: 1 },
  { id: 2, name: { id: 'Briket BBQ & Restoran', en: 'BBQ & Restaurant Briquettes' }, slug: 'bbq-briquettes', description: { id: 'Bara tahan lama dan panas stabil untuk panggangan profesional.', en: 'Long-lasting embers and steady heat for professional grilling.' }, sort_order: 2 },
  { id: 3, name: { id: 'Cocopeat & Turunan Kelapa', en: 'Cocopeat & Coconut Derivatives' }, slug: 'cocopeat', description: { id: 'Media tanam cocopeat blok dan grow bag ramah lingkungan.', en: 'Eco-friendly cocopeat blocks and grow bags for horticulture.' }, sort_order: 3 },
  { id: 4, name: { id: 'Gula Kelapa & Aren Organik', en: 'Organic Coconut & Palm Sugar' }, slug: 'palm-sugar', description: { id: 'Gula semut dan cetak alami kualitas ekspor.', en: 'Export-grade natural granulated and molded palm sugar.' }, sort_order: 4 },
]

const packagings: Packaging[] = [
  {
    id: 1,
    name: { id: 'Master Carton 10 kg', en: '10 kg Master Carton' },
    material: { id: 'Double-wall corrugated carton + inner plastic liner', en: 'Double-wall corrugated carton + inner plastic liner' },
    size: '10 kg',
    dimension: '27 × 27 × 21 cm',
    description: { id: 'Kemasan ekspor paling populer untuk briket shisha dengan perlindungan kelembapan ganda.', en: 'Most popular export carton for shisha briquettes with double moisture barrier.' },
    image: '/uploads/mockups/pack-master-carton-10kg.jpg',
  },
  {
    id: 2,
    name: { id: 'Retail Inner Box 1 kg', en: '1 kg Retail Inner Box' },
    material: { id: 'Duplex 350 gsm laminasi matte / glossy', en: '350 gsm duplex board with matte/glossy lamination' },
    size: '1 kg',
    dimension: '13 × 13 × 8 cm',
    description: { id: 'Kotak ritel full-color siap pajang, mendukung cetak merek Private Label.', en: 'Full-color retail-ready box, supporting Private Label brand printing.' },
    image: '/uploads/mockups/pack-retail-box-1kg.jpg',
  },
  {
    id: 3,
    name: { id: 'Heavy-Duty Carton 15 kg', en: '15 kg Heavy-Duty Carton' },
    material: { id: '5-ply corrugated box', en: '5-ply corrugated box' },
    size: '15 kg',
    dimension: '38 × 28 × 22 cm',
    description: { id: 'Cocok untuk briket BBQ hexagonal atau bantal kebutuhan restoran dan katering.', en: 'Ideal for hexagonal or pillow BBQ briquettes for restaurants and catering.' },
    image: '/uploads/mockups/pack-carton-15kg.jpg',
  },
  {
    id: 4,
    name: { id: 'PP Woven Bag 25 kg', en: '25 kg PP Woven Bag' },
    material: { id: 'Polypropylene woven + inner PE', en: 'Polypropylene woven + inner PE' },
    size: '25 kg',
    dimension: '50 × 80 cm',
    description: { id: 'Karung ekonomis untuk pengiriman curah briket BBQ atau gula kelapa industri.', en: 'Cost-effective sack for bulk BBQ briquettes or industrial palm sugar.' },
    image: '/uploads/mockups/pack-pp-bag-25kg.jpg',
  },
  {
    id: 5,
    name: { id: 'Cocopeat Palletized 5 kg Block', en: 'Palletized 5 kg Cocopeat Block' },
    material: { id: 'Stretch-wrapped export pallet', en: 'Stretch-wrapped export pallet' },
    size: '5 kg / block',
    dimension: '30 × 30 × 12 cm',
    description: { id: 'Blok cocopeat terkompresi rapi di atas palet ISPM-15 siap muat kontainer.', en: 'Compressed cocopeat blocks neatly stacked on ISPM-15 export pallets.' },
    image: '/uploads/mockups/pack-cocopeat-pallet.jpg',
  },
]

const certifications: Certification[] = [
  { id: 1, name: 'Certificate of Analysis (COA)', issuer: 'Independent Lab / Carsurin', number: 'COA-2026-TC01', valid_until: '2027-12-31' },
  { id: 2, name: 'Material Safety Data Sheet (MSDS)', issuer: 'TriCoco QA Division', number: 'MSDS-UN1361-26', valid_until: '2027-12-31' },
  { id: 3, name: 'Self-Heating Test (SHT) UN N.4', issuer: 'Accredited Maritime Lab', number: 'SHT-2026-884', valid_until: '2027-06-30' },
  { id: 4, name: 'Phytosanitary Certificate', issuer: 'Indonesia Agricultural Quarantine', number: 'PHY-ID-2026', valid_until: 'Per Shipment' },
]

const products: Product[] = [
  {
    id: 1,
    product_category_id: 1,
    category: categories[0],
    name: { id: 'Briket Shisha Kubus Premium 25mm', en: 'Premium Shisha Cube Briquettes 25mm' },
    slug: 'shisha-cube-25mm',
    origin: { id: 'Jawa Tengah & Sumatera, Indonesia', en: 'Central Java & Sumatra, Indonesia' },
    summary: {
      id: 'Kubus presisi 25×25×25 mm dengan abu putih bersih < 2.2%, tanpa asap dan tanpa bau.',
      en: 'Precision 25×25×25 mm cubes with clean white ash < 2.2%, smokeless and odorless.',
    },
    description: {
      id: 'Diproduksi dari 100% tempurung kelapa tua pilihan tanpa campuran kayu atau batu bara. Memberikan panas stabil hingga 120 menit tanpa pecah saat dijatuhkan.',
      en: 'Manufactured from 100% mature coconut shells with zero wood or coal fillers. Delivers steady heat for up to 120 minutes without cracking on drop.',
    },
    moq_value: 18,
    moq_unit: 'MT (1×20ft FCL)',
    moq_note: { id: 'Bisa campur ukuran dalam 1 kontainer', en: 'Mixed sizes allowed per container' },
    capacity_value: 110,
    capacity_unit: 'MT',
    capacity_period: 'month',
    lead_time: { id: '14–18 hari kerja', en: '14–18 business days' },
    is_featured: true,
    is_dummy: false,
    status: 'published',
    specs: [
      { parameter: { id: 'Kadar Abu (Ash Content)', en: 'Ash Content' }, value: '2.0 – 2.2', unit: '%' },
      { parameter: { id: 'Kadar Air (Moisture)', en: 'Moisture' }, value: '< 5.5', unit: '%' },
      { parameter: { id: 'Fixed Carbon', en: 'Fixed Carbon' }, value: '> 80', unit: '%' },
      { parameter: { id: 'Nilai Kalor', en: 'Calorific Value' }, value: '7,350', unit: 'kcal/kg' },
      { parameter: { id: 'Waktu Bakar', en: 'Burning Time' }, value: '100 – 120', unit: 'min' },
      { parameter: { id: 'Warna Abu', en: 'Ash Color' }, value: 'White / Light Grey', unit: '-' },
    ],
    customizations: [
      { text: { id: 'Ukuran kubus: 22mm, 25mm, 26mm, 27mm', en: 'Cube sizes: 22mm, 25mm, 26mm, 27mm' } },
      { text: { id: 'Kemasan OEM / Private Label 1 kg & 10 kg', en: 'OEM / Private Label 1 kg & 10 kg packaging' } },
    ],
    images: [
      { path: '/uploads/products/shisha-charcoal-cubes.jpg', is_primary: true },
      { path: '/uploads/products/shisha-briquette-cube.jpg', is_primary: false },
    ],
    packagings: [packagings[0], packagings[1]],
    certifications: [certifications[0], certifications[1], certifications[2]],
  },
  {
    id: 2,
    product_category_id: 1,
    category: categories[0],
    name: { id: 'Briket Shisha Hexagonal & Finger', en: 'Shisha Hexagonal & Finger Briquettes' },
    slug: 'shisha-hexagonal-finger',
    origin: { id: 'Jawa Tengah, Indonesia', en: 'Central Java, Indonesia' },
    summary: {
      id: 'Bentuk hexagonal dan silinder finger yang mudah dinyalakan dengan aliran udara optimal.',
      en: 'Hexagonal and finger shapes engineered for fast ignition and optimal airflow.',
    },
    description: {
      id: 'Dirancang khusus untuk lounge hookah dan pasar Timur Tengah serta Eropa yang mengutamakan nyala merata.',
      en: 'Specially crafted for hookah lounges and Middle Eastern / European markets demanding even heat distribution.',
    },
    moq_value: 18,
    moq_unit: 'MT (1×20ft FCL)',
    capacity_value: 60,
    capacity_unit: 'MT',
    capacity_period: 'month',
    lead_time: { id: '14–21 hari kerja', en: '14–21 business days' },
    is_featured: true,
    is_dummy: false,
    status: 'published',
    specs: [
      { parameter: { id: 'Kadar Abu (Ash Content)', en: 'Ash Content' }, value: '< 2.5', unit: '%' },
      { parameter: { id: 'Kadar Air (Moisture)', en: 'Moisture' }, value: '< 6.0', unit: '%' },
      { parameter: { id: 'Nilai Kalor', en: 'Calorific Value' }, value: '7,200', unit: 'kcal/kg' },
      { parameter: { id: 'Waktu Bakar', en: 'Burning Time' }, value: '90 – 110', unit: 'min' },
    ],
    customizations: [
      { text: { id: 'Panjang potongan custom 35mm – 50mm', en: 'Custom cut length 35mm – 50mm' } },
      { text: { id: 'Inner box 500g / 1kg custom', en: 'Custom 500g / 1kg inner box' } },
    ],
    images: [
      { path: '/uploads/products/shisha-briquette-hexagonal.jpg', is_primary: true },
      { path: '/uploads/products/shisha-briquette-finger.jpg', is_primary: false },
    ],
    packagings: [packagings[0], packagings[1]],
    certifications: [certifications[0], certifications[2]],
  },
  {
    id: 3,
    product_category_id: 2,
    category: categories[1],
    name: { id: 'Briket BBQ Hexagonal Sawdust & Kelapa', en: 'Hexagonal BBQ Briquettes' },
    slug: 'bbq-hexagonal',
    origin: { id: 'Sumatera & Jawa, Indonesia', en: 'Sumatra & Java, Indonesia' },
    summary: {
      id: 'Briket panggangan berbentuk heksagonal berlubang dengan suhu bara tinggi hingga 4–5 jam.',
      en: 'Hollow hexagonal grill briquettes delivering high ember heat for 4–5 hours.',
    },
    description: {
      id: 'Pilihan utama restoran BBQ, yakitori, dan katering karena tidak mengeluarkan percikan api dan menjaga aroma asli daging.',
      en: 'Top choice for BBQ restaurants, yakitori, and catering with zero sparking and clean flavor preservation.',
    },
    moq_value: 20,
    moq_unit: 'MT (1×20ft FCL)',
    capacity_value: 70,
    capacity_unit: 'MT',
    capacity_period: 'month',
    lead_time: { id: '14–21 hari kerja', en: '14–21 business days' },
    is_featured: true,
    is_dummy: false,
    status: 'published',
    specs: [
      { parameter: { id: 'Kadar Abu (Ash Content)', en: 'Ash Content' }, value: '3.0 – 4.0', unit: '%' },
      { parameter: { id: 'Kadar Air (Moisture)', en: 'Moisture' }, value: '< 6.0', unit: '%' },
      { parameter: { id: 'Nilai Kalor', en: 'Calorific Value' }, value: '7,100', unit: 'kcal/kg' },
      { parameter: { id: 'Waktu Bakar', en: 'Burning Time' }, value: '240 – 300', unit: 'min' },
    ],
    customizations: [
      { text: { id: 'Diameter 45mm / 50mm, panjang 5–20 cm', en: '45mm / 50mm diameter, 5–20 cm length' } },
      { text: { id: 'Karton 10 kg, 15 kg, atau karung 25 kg', en: '10 kg, 15 kg carton or 25 kg PP bag' } },
    ],
    images: [
      { path: '/uploads/products/bbq-briquette-hexagonal.jpg', is_primary: true },
    ],
    packagings: [packagings[2], packagings[3]],
    certifications: [certifications[0], certifications[1]],
  },
  {
    id: 4,
    product_category_id: 2,
    category: categories[1],
    name: { id: 'Briket BBQ Pillow Grade Ekspor', en: 'Export-Grade Pillow BBQ Briquettes' },
    slug: 'bbq-pillow',
    origin: { id: 'Jawa Tengah, Indonesia', en: 'Central Java, Indonesia' },
    summary: {
      id: 'Briket bentuk bantal padat yang praktis untuk panggangan rumah tangga maupun ritel supermarket.',
      en: 'Dense pillow-shaped briquettes ideal for home grilling and supermarket retail.',
    },
    description: {
      id: 'Mudah disusun di atas pemanggang, cepat membara, dan tahan lama dengan residu abu minimal.',
      en: 'Easy to stack on grills, quick to ignite, and long-burning with minimal ash residue.',
    },
    moq_value: 18,
    moq_unit: 'MT (1×20ft FCL)',
    capacity_value: 50,
    capacity_unit: 'MT',
    capacity_period: 'month',
    lead_time: { id: '14–21 hari kerja', en: '14–21 business days' },
    is_featured: true,
    is_dummy: false,
    status: 'published',
    specs: [
      { parameter: { id: 'Kadar Abu (Ash Content)', en: 'Ash Content' }, value: '< 3.5', unit: '%' },
      { parameter: { id: 'Kadar Air (Moisture)', en: 'Moisture' }, value: '< 6.0', unit: '%' },
      { parameter: { id: 'Waktu Bakar', en: 'Burning Time' }, value: '180 – 220', unit: 'min' },
    ],
    customizations: [
      { text: { id: 'Kemasan kantong kertas 3 kg / 5 kg / 10 kg', en: '3 kg / 5 kg / 10 kg kraft paper bags' } },
    ],
    images: [
      { path: '/uploads/products/bbq-briquette-pillow.jpg', is_primary: true },
      { path: '/uploads/products/bbq-pillow-briquettes.jpg', is_primary: false },
    ],
    packagings: [packagings[2], packagings[3]],
    certifications: [certifications[0], certifications[1]],
  },
  {
    id: 5,
    product_category_id: 3,
    category: categories[2],
    name: { id: 'Cocopeat Blok Low-EC Premium', en: 'Premium Low-EC Cocopeat Block' },
    slug: 'cocopeat-low-ec',
    origin: { id: 'Sulawesi & Jawa, Indonesia', en: 'Sulawesi & Java, Indonesia' },
    summary: {
      id: 'Media tanam sabut kelapa terkompresi 5 kg dengan kadar garam rendah (EC < 0.5 mS/cm) untuk hidroponik & greenhouse.',
      en: '5 kg compressed coco coir growing medium with low EC (< 0.5 mS/cm) for hydroponics & greenhouses.',
    },
    description: {
      id: 'Dicuci bersih dengan air tawar dan dijemur alami, mampu mengembang hingga 70–75 liter per blok 5 kg.',
      en: 'Freshwater-washed and sun-dried, expanding up to 70–75 liters per 5 kg block.',
    },
    moq_value: 22,
    moq_unit: 'MT (1×40ft HC)',
    capacity_value: 150,
    capacity_unit: 'MT',
    capacity_period: 'month',
    lead_time: { id: '14–21 hari kerja', en: '14–21 business days' },
    is_featured: false,
    is_dummy: false,
    status: 'published',
    specs: [
      { parameter: { id: 'EC Level', en: 'EC Level' }, value: '< 0.5', unit: 'mS/cm' },
      { parameter: { id: 'pH', en: 'pH' }, value: '5.5 – 6.5', unit: '-' },
      { parameter: { id: 'Kadar Air (Moisture)', en: 'Moisture' }, value: '< 15', unit: '%' },
      { parameter: { id: 'Rasio Kompresi', en: 'Compression Ratio' }, value: '5 : 1', unit: '-' },
    ],
    customizations: [
      { text: { id: 'Blok 5 kg atau Grow Bag UV-treated', en: '5 kg blocks or UV-treated Grow Bags' } },
    ],
    images: [
      { path: '/uploads/products/cocopeat-premium.jpg', is_primary: true },
      { path: '/uploads/mockups/cocopeat-block.jpg', is_primary: false },
      { path: '/uploads/mockups/cocopeat-grow-bag.jpg', is_primary: false },
    ],
    packagings: [packagings[4]],
    certifications: [certifications[3]],
  },
  {
    id: 6,
    product_category_id: 4,
    category: categories[3],
    name: { id: 'Gula Kelapa Organik (Organic Coconut Sugar)', en: 'Organic Coconut Palm Sugar' },
    slug: 'organic-coconut-sugar',
    origin: { id: 'Banyumas, Jawa Tengah', en: 'Banyumas, Central Java' },
    summary: {
      id: 'Gula semut kelapa organik berindeks glikemik rendah, diproses higienis untuk industri makanan & ekspor.',
      en: 'Low-glycemic organic granulated coconut sugar hygienically processed for food & export.',
    },
    description: {
      id: 'Dihasilkan dari nira kelapa murni petani binaan dengan pengayakan halus (mesh 16–20) dan kadar air rendah.',
      en: 'Harvested from pure coconut blossom nectar with fine 16–20 mesh sieving and low moisture.',
    },
    moq_value: 5,
    moq_unit: 'MT',
    capacity_value: 40,
    capacity_unit: 'MT',
    capacity_period: 'month',
    lead_time: { id: '10–14 hari kerja', en: '10–14 business days' },
    is_featured: false,
    is_dummy: false,
    status: 'published',
    specs: [
      { parameter: { id: 'Kadar Air (Moisture)', en: 'Moisture' }, value: '< 2.0', unit: '%' },
      { parameter: { id: 'Mesh Size', en: 'Mesh Size' }, value: '16 – 20', unit: 'mesh' },
    ],
    customizations: [
      { text: { id: 'Kemasan 25 kg kraft bag atau pouch ritel', en: '25 kg kraft bag or retail pouches' } },
    ],
    images: [
      { path: '/uploads/products/palm-sugar-organik.jpg', is_primary: true },
      { path: '/uploads/products/gula-aren-palm-sugar.jpg', is_primary: false },
      { path: '/uploads/products/gula-merah-kelapa.jpg', is_primary: false },
    ],
    packagings: [packagings[3]],
    certifications: [certifications[0], certifications[3]],
  },
]

const banners: Banner[] = [
  {
    id: 1,
    title: {
      id: 'Briket Tempurung Kelapa Kualitas Ekspor',
      en: 'Export-Grade Coconut Shell Briquettes',
    },
    subtitle: {
      id: 'Abu putih bersih < 2.2%, panas konsisten 120 menit, siap OEM & Private Label.',
      en: 'Clean white ash < 2.2%, steady 120-minute burn, ready for OEM & Private Label.',
    },
    image: '/uploads/products/shisha-charcoal-cubes.jpg',
    cta_label: { id: 'Lihat Katalog Produk', en: 'Explore Products' },
    cta_link: '/products',
  },
  {
    id: 2,
    title: {
      id: 'Pasokan Kontainer Bulanan yang Terjamin',
      en: 'Reliable Monthly Container Supply',
    },
    subtitle: {
      id: 'Kapasitas 180 MT/bulan dengan dokumentasi ekspor lengkap (COA, MSDS, SHT).',
      en: '180 MT/month capacity with complete export documentation (COA, MSDS, SHT).',
    },
    image: '/uploads/products/bbq-briquette-hexagonal.jpg',
    cta_label: { id: 'Minta Penawaran / Sampel', en: 'Request Quote / Sample' },
    cta_link: '/contact',
  },
]

const destinations: Destination[] = [
  { id: 1, country: { id: 'Uni Emirat Arab', en: 'United Arab Emirates' }, port: 'Jebel Ali', incoterms: 'FOB / CIF', notes: { id: 'Pengiriman rutin briket shisha kubus 25mm & 26mm.', en: 'Regular shipments of 25mm & 26mm shisha cubes.' } },
  { id: 2, country: { id: 'Jerman', en: 'Germany' }, port: 'Hamburg', incoterms: 'FOB / CIF', notes: { id: 'Kemasan Private Label 1 kg full-color standar UE.', en: 'EU-standard 1 kg full-color Private Label packaging.' } },
  { id: 3, country: { id: 'Arab Saudi', en: 'Saudi Arabia' }, port: 'Jeddah / Dammam', incoterms: 'FOB / CNF', notes: { id: 'Briket kubus & finger untuk distributor regional.', en: 'Cube & finger briquettes for regional distributors.' } },
  { id: 4, country: { id: 'Belanda', en: 'Netherlands' }, port: 'Rotterdam', incoterms: 'FOB / CIF', notes: { id: 'Briket shisha & cocopeat low-EC untuk hortikultura.', en: 'Shisha briquettes & low-EC cocopeat for horticulture.' } },
  { id: 5, country: { id: 'Jepang', en: 'Japan' }, port: 'Tokyo / Yokohama', incoterms: 'FOB / CIF', notes: { id: 'Briket BBQ hexagonal berlubang untuk restoran.', en: 'Hollow hexagonal BBQ briquettes for restaurants.' } },
  { id: 6, country: { id: 'Amerika Serikat', en: 'United States' }, port: 'Los Angeles / Houston', incoterms: 'FOB / CIF', notes: { id: 'Briket BBQ pillow & kubus untuk pasar ritel.', en: 'Pillow BBQ & cube briquettes for retail.' } },
]

const postCategories: PostCategory[] = [
  { id: 1, name: { id: 'Panduan Ekspor', en: 'Export Guide' }, slug: 'export-guide' },
  { id: 2, name: { id: 'Kualitas & Produksi', en: 'Quality & Production' }, slug: 'quality-production' },
]

const posts: Post[] = [
  {
    id: 1,
    title: {
      id: 'Cara Menilai Kualitas Briket Kelapa Sebelum Impor dari Indonesia',
      en: 'How to Evaluate Coconut Briquette Quality Before Importing from Indonesia',
    },
    slug: 'evaluate-coconut-briquette-quality',
    excerpt: {
      id: 'Pelajari parameter penting mulai dari kadar abu, drop test, hingga kadar air agar pengiriman Anda aman dan konsisten.',
      en: 'Learn key parameters from ash content and drop tests to moisture levels to ensure consistent shipments.',
    },
    content: {
      id: 'Kualitas briket arang kelapa sangat ditentukan oleh kemurnian bahan baku tempurung kelapa dan proses pengeringan oven.\n\n1. Kadar Abu (Ash Content): Briket shisha premium idealnya memiliki kadar abu di bawah 2.5% dengan warna abu putih bersih.\n2. Drop Test: Jatuhkan briket dari ketinggian 1 meter ke permukaan keras — briket berkualitas tidak mudah retak.\n3. Aroma & Asap: Saat dibakar, briket murni tidak mengeluarkan bau kimia atau asap tebal.',
      en: 'Coconut charcoal briquette quality is largely determined by shell purity and controlled oven drying.\n\n1. Ash Content: Premium shisha briquettes ideally have < 2.5% ash with clean white ash color.\n2. Drop Test: Dropping a briquette from 1 meter onto a hard surface should not cause it to crack.\n3. Odor & Smoke: Pure coconut briquettes burn without chemical odors or heavy smoke.',
    },
    cover_image: '/uploads/products/shisha-charcoal-cubes.jpg',
    published_at: '2026-11-18T09:00:00Z',
    category: postCategories[1],
  },
  {
    id: 2,
    title: {
      id: 'Mengenal Dokumen Wajib Ekspor Briket: COA, MSDS, dan Self-Heating Test',
      en: 'Essential Export Documents for Charcoal Briquettes: COA, MSDS & SHT',
    },
    slug: 'essential-charcoal-export-documents',
    excerpt: {
      id: 'Panduan lengkap dokumen keselamatan pelayaran agar kargo briket Anda lolos inspeksi pelabuhan tanpa hambatan.',
      en: 'A complete guide to maritime safety documents so your charcoal cargo clears port inspection smoothly.',
    },
    content: {
      id: 'Pengiriman briket arang melalui jalur laut memerlukan kepatuhan terhadap regulasi IMDG Code. Dokumen seperti Certificate of Analysis (COA), MSDS, dan Self-Heating Test (UN N.4) memastikan kargo stabil secara termal selama pelayaran.',
      en: 'Sea freight for charcoal briquettes requires compliance with IMDG Code regulations. Documents such as Certificate of Analysis (COA), MSDS, and Self-Heating Test (UN N.4) verify thermal stability during transit.',
    },
    cover_image: '/uploads/mockups/pack-master-carton-10kg.jpg',
    published_at: '2026-10-25T09:00:00Z',
    category: postCategories[0],
  },
  {
    id: 3,
    title: {
      id: 'Tips Memilih Kemasan Private Label untuk Pasar Shisha Eropa & Timur Tengah',
      en: 'Choosing Private Label Packaging for European & Middle Eastern Shisha Markets',
    },
    slug: 'private-label-packaging-tips',
    excerpt: {
      id: 'Perbedaan preferensi kemasan 1 kg, 500 g, dan master carton 10 kg untuk memaksimalkan daya tarik ritel.',
      en: 'Understanding 1 kg, 500 g, and 10 kg master carton preferences to maximize retail shelf appeal.',
    },
    content: {
      id: 'Kemasan bukan hanya pelindung dari kelembapan selama pengiriman laut, tetapi juga wajah merek Anda di rak toko. Penggunaan inner plastic liner di dalam master carton sangat krusial untuk menjaga kadar air tetap di bawah 6%.',
      en: 'Packaging not only protects briquettes from humidity during ocean transit but also represents your brand on retail shelves. An inner plastic liner inside the master carton is crucial to keep moisture below 6%.',
    },
    cover_image: '/uploads/mockups/pack-retail-box-1kg.jpg',
    published_at: '2026-09-12T09:00:00Z',
    category: postCategories[0],
  },
]

const albums: Album[] = [
  {
    id: 1,
    name: { id: 'Produk & Varian Briket', en: 'Briquette Products & Shapes' },
    slug: 'briquette-products',
    items: [
      { id: 1, type: 'image', path: '/uploads/products/shisha-charcoal-cubes.jpg', caption: { id: 'Briket Kubus 25mm', en: '25mm Cube Briquettes' } },
      { id: 2, type: 'image', path: '/uploads/products/shisha-briquette-hexagonal.jpg', caption: { id: 'Briket Hexagonal', en: 'Hexagonal Briquettes' } },
      { id: 3, type: 'image', path: '/uploads/products/bbq-briquette-hexagonal.jpg', caption: { id: 'Briket BBQ Restoran', en: 'Restaurant BBQ Briquettes' } },
      { id: 4, type: 'image', path: '/uploads/products/bbq-briquette-pillow.jpg', caption: { id: 'Briket BBQ Pillow', en: 'Pillow BBQ Briquettes' } },
    ],
  },
  {
    id: 2,
    name: { id: 'Kemasan Ekspor & OEM', en: 'Export Packaging & OEM' },
    slug: 'export-packaging',
    items: [
      { id: 5, type: 'image', path: '/uploads/mockups/pack-master-carton-10kg.jpg', caption: { id: 'Master Carton 10 kg', en: '10 kg Master Carton' } },
      { id: 6, type: 'image', path: '/uploads/mockups/pack-retail-box-1kg.jpg', caption: { id: 'Retail Box 1 kg', en: '1 kg Retail Box' } },
      { id: 7, type: 'image', path: '/uploads/mockups/pack-cocopeat-pallet.jpg', caption: { id: 'Palet Ekspor Cocopeat', en: 'Cocopeat Export Pallet' } },
    ],
  },
]

const inquiries: Inquiry[] = [
  {
    id: 1,
    name: 'Ahmad Al-Mansoor',
    company: 'Gulf Hookah Trading LLC',
    email: 'ahmad@gulfhookah.example',
    phone: '+971 50 123 4567',
    country: 'UAE',
    product: { id: 1, name: products[0].name },
    quantity: '1 x 20ft FCL (18 MT)',
    message: 'Please send FOB Tanjung Emas quotation and 2 kg sample details for 25mm cubes with 1 kg private label box.',
    status: 'new',
    created_at: '2026-12-09T10:15:00Z',
  },
  {
    id: 2,
    name: 'Lukas Weber',
    company: 'Rheinland Charcoal GmbH',
    email: 'l.weber@rheinland-charcoal.example',
    phone: '+49 170 987 6543',
    country: 'Germany',
    product: { id: 3, name: products[2].name },
    quantity: '2 x 40ft HQ / month',
    message: 'Looking for long-term OEM partner for hexagonal BBQ briquettes in 10 kg cartons.',
    status: 'processing',
    note: 'Sampel dikirim via DHL',
    created_at: '2026-12-05T14:30:00Z',
  },
]

const demoUser = { id: 1, name: 'Demo Admin', email: 'admin@tricoco.demo' }

const paginate = <T,>(items: T[], search: URLSearchParams): Paginated<T> => {
  const perPage = Number(search.get('per_page') || '12')
  const page = Math.max(1, Number(search.get('page') || '1'))
  const start = (page - 1) * perPage
  return {
    data: items.slice(start, start + perPage),
    current_page: page,
    last_page: Math.max(1, Math.ceil(items.length / perPage)),
    total: items.length,
  }
}

const adminCollections: Record<string, unknown[]> = {
  products,
  categories,
  packagings,
  certifications,
  banners,
  destinations,
  posts,
  'post-categories': postCategories,
  albums,
}

export async function demoRequest<T>(method: string, rawPath: string, body?: unknown): Promise<T> {
  const [pathname, query = ''] = rawPath.split('?')
  const qs = new URLSearchParams(query)

  // Auth
  if (pathname === '/auth/login' && method === 'POST') {
    return { token: 'demo-token', user: demoUser } as T
  }
  if (pathname === '/auth/me' && method === 'GET') {
    return demoUser as T
  }
  if ((pathname === '/auth/logout' || pathname === '/auth/password') && method === 'POST') {
    return { ok: true } as T
  }

  // Public GET endpoints
  if (method === 'GET') {
    if (pathname === '/public/settings') return demoSettings as T
    if (pathname === '/public/categories') return categories as T
    if (pathname === '/public/packagings') return packagings as T
    if (pathname === '/public/certifications') return certifications as T
    if (pathname === '/public/banners') return banners as T
    if (pathname === '/public/destinations') return destinations as T
    if (pathname === '/public/post-categories') return postCategories as T
    if (pathname === '/public/albums') return albums as T

    if (pathname === '/public/products') {
      let list = [...products]
      const cat = qs.get('category')
      const q = (qs.get('q') || '').toLowerCase()
      const featured = qs.get('featured')
      const limit = Number(qs.get('limit') || '0')
      if (cat) list = list.filter((p) => p.category?.slug === cat)
      if (featured === '1') list = list.filter((p) => p.is_featured)
      if (q) {
        list = list.filter((p) =>
          [p.name.id, p.name.en, p.summary?.id, p.summary?.en].some((s) => s?.toLowerCase().includes(q)),
        )
      }
      if (limit > 0) list = list.slice(0, limit)
      return list as T
    }

    if (pathname.startsWith('/public/products/')) {
      const slug = pathname.replace('/public/products/', '')
      const found = products.find((p) => p.slug === slug) ?? products[0]
      return found as T
    }

    if (pathname === '/public/posts') {
      let list = [...posts]
      const cat = qs.get('category')
      const q = (qs.get('q') || '').toLowerCase()
      if (cat) list = list.filter((p) => p.category?.slug === cat)
      if (q) list = list.filter((p) => [p.title.id, p.title.en].some((s) => s?.toLowerCase().includes(q)))
      return paginate(list, qs) as T
    }

    if (pathname.startsWith('/public/posts/')) {
      const slug = pathname.replace('/public/posts/', '')
      const found = posts.find((p) => p.slug === slug) ?? posts[0]
      return found as T
    }

    // Admin GET endpoints
    if (pathname === '/admin/dashboard') {
      return {
        products: products.length,
        products_published: products.filter((p) => p.status === 'published').length,
        posts: posts.length,
        albums: albums.length,
        inquiries_total: inquiries.length,
        inquiries_new: inquiries.filter((i) => i.status === 'new').length,
        inquiries_30d: inquiries.length,
        recent_inquiries: inquiries.slice(0, 5),
      } as T
    }

    if (pathname === '/admin/settings') return demoSettings as T

    if (pathname === '/admin/inquiries') {
      const status = qs.get('status')
      const list = status ? inquiries.filter((i) => i.status === status) : inquiries
      return paginate(list, qs) as T
    }

    const adminMatch = pathname.match(/^\/admin\/([a-z-]+)(?:\/(\d+))?$/)
    if (adminMatch) {
      const [, resource, idStr] = adminMatch
      const list = (adminCollections[resource] ?? []) as { id: number }[]
      if (idStr) {
        const item = list.find((x) => x.id === Number(idStr))
        return (item ?? list[0] ?? {}) as T
      }
      return paginate(list, qs) as T
    }
  }

  // Public inquiry submission (demo simulation)
  if (pathname === '/public/inquiries' && method === 'POST') {
    const payload = (body ?? {}) as Partial<Inquiry> & { product_id?: number | null }
    const prod = products.find((p) => p.id === payload.product_id)
    const created: Inquiry = {
      id: inquiries.length + 1,
      name: payload.name || 'Demo Visitor',
      company: payload.company || null,
      email: payload.email || 'visitor@example.com',
      phone: payload.phone || null,
      country: payload.country || null,
      product: prod ? { id: prod.id, name: prod.name } : null,
      quantity: payload.quantity || null,
      message: payload.message || '',
      status: 'new',
      created_at: new Date().toISOString(),
    }
    inquiries.unshift(created)
    return created as T
  }

  // Admin write operations (in-memory demo simulation)
  if (pathname === '/admin/media' && method === 'POST') {
    return { path: '/uploads/products/shisha-charcoal-cubes.jpg' } as T
  }

  if (pathname.startsWith('/admin/inquiries/') && method === 'PUT') {
    const id = Number(pathname.split('/').pop())
    const item = inquiries.find((i) => i.id === id)
    if (item && body && typeof body === 'object') Object.assign(item, body)
    return (item ?? inquiries[0]) as T
  }

  if (pathname.startsWith('/admin/inquiries/') && method === 'DELETE') {
    const id = Number(pathname.split('/').pop())
    const idx = inquiries.findIndex((i) => i.id === id)
    if (idx >= 0) inquiries.splice(idx, 1)
    return undefined as T
  }

  return { ok: true } as T
}

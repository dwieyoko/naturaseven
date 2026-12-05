export const SITE_CONFIG = {
  brand: "Natura Seven",
  company: "PT Tujuh Pilar Mulia",
  tagline: "Solusi Herbal Modern untuk Gaya Hidup Sehat",
  legal: {
    izinEdar: "POM TR263016481",
    category: "Obat Tradisional / Jamu (Terdaftar Resmi BPOM RI)",
  },
  contact: {
    email: "info@naturaseven.com",
    whatsappDisplay: "0821 1048 877",
    whatsappNumber: "628211048877",
    defaultPurchaseMessage:
      "Halo Admin Natura Seven, saya ingin memesan Channa Seven (70 Kapsul @ 400 mg — Rp 350.000). Mohon info stok dan pengiriman.",
    defaultConsultMessage:
      "Halo Tim Natura Seven, saya ingin berkonsultasi mengenai kandungan dan aturan pakai Channa Seven.",
    office: "Jogjakarta, Indonesia",
    hours: [
      { day: "Senin – Jumat", time: "08.00 – 17.00 WIB" },
      { day: "Sabtu", time: "08.00 – 14.00 WIB" },
      { day: "Minggu & Hari Libur", time: "Tutup" },
    ],
  },
  links: {
    partnerPortal: "https://app.naturaseven.com",
    marketingPlanPdf:
      "https://naturaseven.com/files/marketing-plan-natura-seven.pdf",
    partnerGuidePdf:
      "https://naturaseven.com/files/panduan-mitra-natura-seven.pdf",
    zoomAgenda: "https://naturaseven.com/zoom",
    articles: "https://naturaseven.com/berita",
    privacy: "https://naturaseven.com/privacy",
    terms: "https://naturaseven.com/terms",
  },
  product: {
    name: "Channa Seven (Minyak Ikan Gabus)",
    shortName: "Channa Seven",
    latinName: "Oleum Channa striata",
    dosagePerCapsule: "400 mg",
    packaging: "70 Kapsul @ 400 mg",
    priceNormal: 350000,
    priceMember: 300000,
    summary:
      "Minyak ikan gabus (Channa striata) premium dalam kemasan 70 kapsul @ 400 mg dari PT Tujuh Pilar Mulia. Kaya akan albumin 3,4 gr%, Omega-3 (EPA & DHA), Omega-6, Omega-9, asam amino esensial, zinc, dan tembaga.",
    composition: "Tiap kapsul mengandung Oleum Channa striata 400 mg.",
    mechanism:
      "Ikan gabus bekerja melalui kombinasi albumin, asam amino esensial, Omega-3, Omega-6, Omega-9, vitamin, dan mineral yang secara sinergis membantu mengurangi peradangan, mendukung pembentukan kolagen, merangsang angiogenesis (pembentukan pembuluh darah baru), memperlancar suplai oksigen dan nutrisi ke jaringan, membantu regenerasi sel dan jaringan, serta mendukung fungsi imun tubuh.",
    storage:
      "Simpan di tempat yang kering pada suhu di bawah 30°C dan terlindung dari sinar matahari langsung.",
    dosageNote:
      "Aturan pakai harian: 1–2 kapsul per hari setelah makan. Dosis rekomendasi lanjutan pada informasi produk: 1000 mg per hari (400 mg diminum 3 kali sehari setelah makan); untuk kondisi lemak darah sangat tinggi dapat disesuaikan hingga 2–4 gram per hari sesuai saran tenaga ahli.",
    images: {
      hero: "/images/channa-hero-studio.jpg",
      cutout: "/images/channa-cutout.png",
      favicon: "/images/favicon.png",
    },
  },
  testimonialVideo: {
    youtubeId: "sUxKV0UGaBw",
    embedUrl: "https://www.youtube.com/embed/sUxKV0UGaBw",
    title: "Testimoni Pengguna Channa Seven",
    subtitle:
      "Simak langsung cerita pengalaman nyata dari pengguna Channa Seven yang dipublikasikan melalui kanal resmi Natura Seven.",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_PURCHASE_URL = buildWhatsAppUrl(
  SITE_CONFIG.contact.defaultPurchaseMessage
);

export const WHATSAPP_CONSULT_URL = buildWhatsAppUrl(
  SITE_CONFIG.contact.defaultConsultMessage
);

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export const NUTRIENT_HIGHLIGHTS = [
  {
    id: "albumin",
    name: "Albumin",
    measure: "3,4 gr%",
    role: "Protein utama darah",
    detail:
      "Berperan menjaga tekanan osmotik darah, membantu pemulihan pasca operasi, serta mendukung regenerasi jaringan tubuh.",
  },
  {
    id: "omega3",
    name: "Omega-3",
    measure: "EPA & DHA",
    role: "Kesehatan jantung & otak",
    detail:
      "Asam lemak esensial yang membantu menjaga kesehatan otot jantung, fungsi saraf, dan kejernihan kognitif.",
  },
  {
    id: "omega69",
    name: "Omega-6 & 9",
    measure: "Arakidonat & Oleat",
    role: "Keseimbangan lipid & sendi",
    detail:
      "Mendukung respons antiinflamasi alami tubuh, kelenturan sendi, serta membantu menjaga profil lemak darah.",
  },
  {
    id: "amino-mineral",
    name: "Asam Amino, Zinc & Tembaga",
    measure: "Nutrisi sinergis",
    role: "Daya tahan & sintesis kolagen",
    detail:
      "Asam amino esensial lengkap berpadu dengan mineral zinc dan tembaga untuk menunjang sistem imun dan pemulihan sel.",
  },
] as const;

export const MAIN_BENEFITS = [
  "Membantu membersihkan timbunan lemak (trigliserida) dalam darah",
  "Memelihara kesehatan fungsi otot jantung",
  "Mempercepat penyembuhan luka dan pemulihan pasca operasi",
  "Membantu menjaga kadar albumin tubuh",
  "Mengurangi peradangan (antiinflamasi)",
  "Mendukung kesehatan otak dan saraf (Omega-3, 6, 9)",
  "Menjaga kesehatan sendi dan otot",
  "Meningkatkan daya tahan tubuh",
  "Membantu regenerasi jaringan dan kesehatan kulit",
] as const;

export const CONSUMPTION_STEPS = [
  {
    step: "01",
    title: "1–2 Kapsul per Hari",
    description:
      "Setiap kapsul berisi 400 mg Oleum Channa striata murni. Sesuaikan takaran dengan kebutuhan harian Anda.",
  },
  {
    step: "02",
    title: "Diminum Setelah Makan",
    description:
      "Konsumsi setelah makan bersama air putih agar penyerapan nutrisi lemak sehat dan albumin berlangsung optimal serta nyaman di lambung.",
  },
  {
    step: "03",
    title: "Rutin & Simpan dengan Benar",
    description:
      "Konsumsi secara konsisten sebagai bagian dari pola hidup sehat. Simpan botol/kemasan di tempat kering di bawah suhu 30°C.",
  },
] as const;

export const TRUST_PILLARS = [
  {
    label: "Legalitas BPOM RI",
    value: "POM TR263016481",
    description:
      "Terdaftar resmi di Badan Pengawas Obat dan Makanan Republik Indonesia sebagai obat tradisional/herbal.",
  },
  {
    label: "Perusahaan Resmi",
    value: "PT Tujuh Pilar Mulia",
    description:
      "Dikelola dan didistribusikan secara resmi dari Jogjakarta dengan layanan konsultasi konsumen langsung.",
  },
  {
    label: "Kemasan Berhologram",
    value: "70 Kapsul @ 400 mg",
    description:
      "Dilengkapi segel hologram keaslian pada bagian tutup kotak dan informasi komposisi yang transparan.",
  },
] as const;

export const PARTNERSHIP_PACKAGES = [
  {
    id: "reguler",
    tierLabel: "Silver",
    name: "Mitra Reguler",
    subtitle: "Mulai langkah pertama dengan 1 box produk",
    price: 300000,
    priceLabel: "Mulai dari",
    unitLabel: "1 HU",
    featured: false,
    highlights: [
      "1 Hak Usaha (HU) aktif",
      "Harga mitra Rp 300.000 per box (hemat Rp 50.000 dari harga normal)",
      "Pay out 100% & fee sponsor sesuai ketentuan sistem",
      "Bagi hasil grup hingga 10 level",
    ],
    ctaLabel: "Daftar Mitra Reguler",
    waMessage:
      "Halo Natura Seven, saya tertarik mendaftar Paket Mitra Reguler (Rp 300.000 / 1 HU).",
  },
  {
    id: "vip",
    tierLabel: "VIP",
    name: "Mitra VIP",
    subtitle: "Skala usaha lebih besar dengan 6 hak usaha sekaligus",
    price: 1800000,
    priceLabel: "Paket Mitra",
    unitLabel: "6 HU",
    featured: true,
    highlights: [
      "6 Hak Usaha (HU) aktif sekaligus",
      "Akses harga mitra & stok produk lebih optimal",
      "Bagi hasil peringkat 10% & VIP khusus 7%",
      "Bagi hasil kloning 100% + program reward sesuai Marketing Plan",
    ],
    ctaLabel: "Daftar Mitra VIP",
    waMessage:
      "Halo Natura Seven, saya tertarik mendaftar Paket Mitra VIP (Rp 1.800.000 / 6 HU).",
  },
] as const;

export const PARTNERSHIP_STEPS = [
  {
    step: "1",
    title: "Daftar Akun Gratis",
    description:
      "Buka portal mitra Natura Seven atau hubungi tim via WhatsApp, lalu lengkapi nama lengkap, email, dan data kontak.",
  },
  {
    step: "2",
    title: "Login ke Dashboard Mitra",
    description:
      "Masuk menggunakan nomor HP atau email terdaftar di app.naturaseven.com untuk mengakses dashboard keanggotaan Anda.",
  },
  {
    step: "3",
    title: "Lengkapi Profil & Aktivasi",
    description:
      "Lengkapi data diri dan pilih paket awal (Mitra Reguler 1 HU atau Mitra VIP 6 HU) agar keanggotaan aktif dan siap memasarkan Channa Seven.",
  },
] as const;

export const PRODUCT_FAQS = [
  {
    question: "Apakah Channa Seven sudah terdaftar resmi di BPOM?",
    answer:
      "Ya. Channa Seven (Minyak Ikan Gabus) terdaftar resmi di Badan POM RI dengan nomor izin edar POM TR263016481 di bawah naungan PT Tujuh Pilar Mulia.",
  },
  {
    question: "Berapa isi kemasan dan harga resmi Channa Seven?",
    answer:
      "Satu kotak Channa Seven berisi 70 kapsul @ 400 mg Oleum Channa striata. Harga normal konsumen adalah Rp 350.000 per box, sedangkan harga khusus mitra terdaftar adalah Rp 300.000 per box.",
  },
  {
    question: "Bagaimana aturan konsumsi yang dianjurkan?",
    answer:
      "Anjuran konsumsi harian adalah 1–2 kapsul per hari diminum setelah makan. Pada informasi produk juga tercantum dosis rekomendasi 1000 mg/hari (400 mg 3 kali sehari setelah makan); untuk kebutuhan khusus, konsultasikan terlebih dahulu dengan tenaga kesehatan.",
  },
  {
    question: "Bagaimana cara memesan Channa Seven?",
    answer:
      "Anda dapat menekan tombol 'Beli via WhatsApp' di halaman ini untuk langsung terhubung ke WhatsApp resmi Natura Seven (0821 1048 877) dengan format pesan pemesanan otomatis.",
  },
  {
    question: "Apakah Channa Seven bisa dibeli tanpa menjadi mitra?",
    answer:
      "Bisa. Anda dapat membeli langsung sebagai konsumen dengan harga normal Rp 350.000 per box, atau memilih bergabung sebagai Mitra Reguler (mulai Rp 300.000) apabila ingin mendapatkan harga mitra sekaligus memasarkan produk.",
  },
] as const;

export const PARTNERSHIP_FAQS = [
  {
    question: "Apakah ada biaya pendaftaran untuk menjadi mitra?",
    answer:
      "Tidak ada biaya pendaftaran sama sekali. Pendaftaran akun mitra gratis; Anda cukup memilih paket produk awal (Mitra Reguler mulai Rp 300.000 atau Mitra VIP Rp 1.800.000) untuk aktivasi.",
  },
  {
    question: "Berapa modal minimal untuk memulai kemitraan Natura Seven?",
    answer:
      "Anda dapat memulai dari paket Mitra Reguler (Silver) sebesar Rp 300.000 untuk 1 Hak Usaha (HU), atau memilih paket Mitra VIP sebesar Rp 1.800.000 untuk 6 Hak Usaha (HU) sekaligus.",
  },
  {
    question: "Apakah ada target penjualan bulanan bagi mitra?",
    answer:
      "Tidak ada target penjualan bulanan yang mengikat. Anda bebas mengatur ritme penjualan sesuai kapasitas dan waktu Anda.",
  },
  {
    question: "Dukungan apa saja yang diberikan kepada mitra baru?",
    answer:
      "Mitra mendapatkan akses dokumen Marketing Plan, Panduan Mitra, materi edukasi produk, serta jadwal training dan diskusi rutin melalui Meeting Online (Zoom) resmi Natura Seven.",
  },
  {
    question: "Bagaimana cara mendaftar dan mengaktifkan akun mitra?",
    answer:
      "Anda dapat mendaftar melalui portal resmi app.naturaseven.com atau menghubungi WhatsApp tim Natura Seven di 0821 1048 877 untuk panduan pemilihan paket dan aktivasi akun.",
  },
] as const;

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  date: string;
  author: string;
  source: string;
  excerpt: string;
  image: string;
  category: string;
  tags: readonly string[];
}

export const NEWS_ARTICLES: readonly NewsArticle[] = [
  {
    id: "cmqnhwjwz000dp8evb9e8jajx",
    slug: "malnutrisi-pada-lansia-solusi-protein-albumin-yang-mudah-diserap",
    title: "Malnutrisi pada Lansia: Solusi Protein Albumin yang Mudah Diserap",
    date: "25 Maret 2026",
    author: "Prof. Dr. Sri Mulyani, Sp.GK",
    source: "Jurnal Gizi Klinik Indonesia, 2026",
    excerpt:
      "Lebih dari 30% lansia di Indonesia mengalami malnutrisi protein. Terapi albumin dari ekstrak ikan gabus terbukti meningkatkan kadar albumin serum dari 2,8 g/dL menjadi 3,8 g/dL dalam 6 minggu.",
    image: "/images/berita/artikel-1.jpg",
    category: "Lansia",
    tags: ["Lansia", "Malnutrisi", "Protein"],
  },
  {
    id: "cmqnhwjvn000cp8evnkvl3erq",
    slug: "pasca-operasi-percepatan-pemulihan-dengan-albumin-alami",
    title: "Pasca Operasi: Percepatan Pemulihan dengan Albumin Alami",
    date: "1 April 2026",
    author: "dr. Dian Permata Sari, Sp.B",
    source: "Journal of Surgical Recovery, Vol. 5(2), 2026",
    excerpt:
      "Pasien pasca operasi besar yang diberi suplemen albumin ikan gabus menunjukkan penyembuhan luka 40% lebih cepat dan lama rawat inap lebih singkat 3 hari.",
    image: "/images/berita/artikel-2.jpg",
    category: "Pasca Operasi",
    tags: ["Pasca Operasi", "Penyembuhan", "Regenerasi"],
  },
  {
    id: "cmqnhwju7000bp8ev80u2exy5",
    slug: "penyakit-jantung-koroner-pencegahan-dengan-nutrisi-premium",
    title: "Penyakit Jantung Koroner: Pencegahan dengan Nutrisi Premium",
    date: "8 April 2026",
    author: "dr. Faisal Rahman, Sp.JP",
    source: "Jurnal Kardiologi Indonesia, Edisi Khusus 2026",
    excerpt:
      "Data dari 120 pasien dengan risiko PJK menunjukkan bahwa diet kaya albumin dan antioksidan alami mampu menurunkan kadar CRP hingga 40% dalam 3 bulan.",
    image: "/images/berita/artikel-3.jpg",
    category: "Jantung",
    tags: ["Jantung", "Inflamasi", "Pencegahan"],
  },
  {
    id: "cmqnhwjsr000ap8evhyf8ixrn",
    slug: "kolesterol-tinggi-pendekatan-alami-menurunkan-ldl",
    title: "Kolesterol Tinggi: Pendekatan Alami Menurunkan LDL",
    date: "15 April 2026",
    author: "dr. Maya Anggraini",
    source: "Jurnal Farmasi Klinik Indonesia, 2026",
    excerpt:
      "Sebuah studi observasional menemukan bahwa konsumsi rutin ekstrak herbal yang kaya omega-3 dan albumin selama 12 minggu mampu menurunkan kadar LDL hingga 18% dan meningkatkan HDL sebesar 12%.",
    image: "/images/berita/artikel-4.jpg",
    category: "Kolesterol",
    tags: ["Kolesterol", "LDL", "Herbal"],
  },
  {
    id: "cmqnhwjra0009p8ev86k12rnu",
    slug: "stroke-iskemik-peran-albumin-dalam-pemulihan-neurologis",
    title: "Stroke Iskemik: Peran Albumin dalam Pemulihan Neurologis",
    date: "22 April 2026",
    author: "Prof. Dr. Bambang Setiawan, Sp.S(K)",
    source: "Indonesian Stroke Journal, Vol. 8(1), 2026",
    excerpt:
      "Studi klinis terhadap 40 pasien stroke iskemik menunjukkan bahwa pemberian suplementasi albumin 25 gram/hari selama 14 hari pasca-serangan memperbaiki skor NIHSS rata-rata 4,2 poin lebih baik.",
    image: "/images/berita/artikel-5.jpg",
    category: "Stroke",
    tags: ["Stroke", "Albumin", "Klinis"],
  },
  {
    id: "cmqnhwjps0008p8evm6qg8rha",
    slug: "asam-urat-terapi-herbal-untuk-menurunkan-kadar-asam-urat",
    title: "Asam Urat: Terapi Herbal untuk Menurunkan Kadar Asam Urat",
    date: "1 Mei 2026",
    author: "dr. Rudi Hartono",
    source: "Rumah Sakit Umum Pusat Nasional, Laporan Kasus 2026",
    excerpt:
      "Seorang pria 52 tahun dengan kadar asam urat 9,8 mg/dL mengalami penurunan hingga 5,2 mg/dL setelah menjalani program detoksifikasi herbal selama 8 minggu.",
    image: "/images/berita/artikel-6.jpg",
    category: "Asam Urat",
    tags: ["Asam Urat", "Herbal", "Terapi"],
  },
  {
    id: "cmqnhwjoa0007p8evqd7lvdz4",
    slug: "hipertensi-menurunkan-tekanan-darah-tanpa-efek-samping",
    title: "Hipertensi: Menurunkan Tekanan Darah Tanpa Efek Samping",
    date: "8 Mei 2026",
    author: "Dr. Sarah Wijaya, M.Sc.",
    source: "Indonesian Journal of Hypertension, 2026",
    excerpt:
      "Penelitian terbaru menunjukkan bahwa konsumsi protein albumin dari ekstrak ikan gabus (Channa striata) secara teratur membantu menstabilkan tekanan darah sistolik hingga 15-20 mmHg pada pasien hipertensi stadium 1.",
    image: "/images/berita/artikel-7.jpg",
    category: "Hipertensi",
    tags: ["Hipertensi", "Penelitian", "Albumin"],
  },
  {
    id: "cmqnhwjms0006p8ev0vqnqlez",
    slug: "diabetes-tipe-2-pemulihan-lewat-pola-hidup-dan-nutrisi-alami",
    title: "Diabetes Tipe 2: Pemulihan Lewat Pola Hidup dan Nutrisi Alami",
    date: "15 Mei 2026",
    author: "dr. Andi Pratama, Sp.PD",
    source: "Jurnal Kedokteran Nusantara, Vol. 12(3), 2025",
    excerpt:
      "Seorang pasien diabetes tipe 2 berhasil menurunkan kadar HbA1c dari 9,2% menjadi 6,8% dalam 4 bulan melalui kombinasi diet herbal, olahraga teratur, dan suplementasi albumin alami.",
    image: "/images/berita/artikel-1.jpg",
    category: "Diabetes",
    tags: ["Diabetes", "Pemulihan", "Nutrisi"],
  },
] as const;

export type LeaderboardTabKey =
  | "top-sponsors"
  | "top-titik"
  | "top-tutup-poin"
  | "new-members"
  | "new-vip-members";

export interface LeaderboardEntry {
  rank: number;
  member_id: number;
  name: string;
  count?: number;
  joined_at?: string;
}

export const LEADERBOARD_SNAPSHOT: Record<
  LeaderboardTabKey,
  readonly LeaderboardEntry[]
> = {
  "top-sponsors": [
    { rank: 1, member_id: 145, name: "Imam Syafii", count: 12 },
    { rank: 2, member_id: 88, name: "Muhammad Lukman Latif", count: 10 },
    { rank: 3, member_id: 94, name: "Murti pujiastuti", count: 6 },
    { rank: 4, member_id: 32, name: "Nur Rohmat", count: 6 },
    { rank: 5, member_id: 74, name: "Meri asma dewi", count: 6 },
    { rank: 6, member_id: 125, name: "Abdul Muawam", count: 5 },
    { rank: 7, member_id: 138, name: "Siti Sarah", count: 5 },
    { rank: 8, member_id: 62, name: "delia paramitha", count: 5 },
    { rank: 9, member_id: 113, name: "KETUT INDRANINGRAT", count: 5 },
    { rank: 10, member_id: 68, name: "Baba Ali Hobby UNIK", count: 5 },
  ],
  "top-titik": [
    { rank: 1, member_id: 193, name: "Nur Fadliya Sari", count: 5 },
    { rank: 2, member_id: 88, name: "Muhammad Lukman Latif", count: 5 },
    { rank: 3, member_id: 125, name: "Abdul Muawam", count: 5 },
    { rank: 4, member_id: 113, name: "KETUT INDRANINGRAT", count: 5 },
    { rank: 5, member_id: 62, name: "delia paramitha", count: 5 },
    { rank: 6, member_id: 138, name: "Siti Sarah", count: 5 },
    { rank: 7, member_id: 94, name: "Murti pujiastuti", count: 5 },
    { rank: 8, member_id: 68, name: "Baba Ali Hobby UNIK", count: 5 },
    { rank: 9, member_id: 119, name: "Mohammad Rifai Muthaher", count: 5 },
    { rank: 10, member_id: 132, name: "Anang Maruf", count: 5 },
  ],
  "top-tutup-poin": [],
  "new-members": [
    { rank: 1, member_id: 200, name: "Asri Kenanga Sari", joined_at: "2026-11-14T06:47:29.448Z" },
    { rank: 2, member_id: 199, name: "Asri Kenanga Sari", joined_at: "2026-11-14T06:41:59.941Z" },
    { rank: 3, member_id: 192, name: "Fatima Jauhari", joined_at: "2026-11-14T06:01:31.085Z" },
    { rank: 4, member_id: 191, name: "Barokah Imogiri", joined_at: "2026-10-23T06:23:27.381Z" },
    { rank: 5, member_id: 188, name: "SAEFUL HUDA", joined_at: "2026-10-22T03:03:37.786Z" },
    { rank: 6, member_id: 163, name: "Kusdiharjo krajan", joined_at: "2026-09-30T12:54:25.622Z" },
    { rank: 7, member_id: 162, name: "Zainal Abidin", joined_at: "2026-09-26T04:41:08.654Z" },
    { rank: 8, member_id: 161, name: "Yenni Arahab", joined_at: "2026-09-23T07:12:50.512Z" },
    { rank: 9, member_id: 160, name: "Yenni Arahab", joined_at: "2026-09-23T07:12:31.728Z" },
    { rank: 10, member_id: 159, name: "Yenni Arahab", joined_at: "2026-09-23T07:12:11.630Z" },
  ],
  "new-vip-members": [
    { rank: 1, member_id: 193, name: "Nur Fadliya Sari", joined_at: "2026-11-14T06:09:32.335Z" },
    { rank: 2, member_id: 182, name: "Wintartik", joined_at: "2026-10-15T10:28:21.166Z" },
    { rank: 3, member_id: 176, name: "asep deni", joined_at: "2026-10-11T13:13:54.056Z" },
    { rank: 4, member_id: 164, name: "Zainal Abidin", joined_at: "2026-10-07T13:47:10.125Z" },
    { rank: 5, member_id: 144, name: "Imam Syafii", joined_at: "2026-09-21T11:37:56.924Z" },
    { rank: 6, member_id: 138, name: "Siti Sarah", joined_at: "2026-09-21T01:20:28.539Z" },
    { rank: 7, member_id: 132, name: "Anang Maruf", joined_at: "2026-09-21T01:03:48.924Z" },
    { rank: 8, member_id: 125, name: "Abdul Muawam", joined_at: "2026-09-20T23:46:28.631Z" },
    { rank: 9, member_id: 119, name: "Mohammad Rifai Muthaher", joined_at: "2026-09-20T22:13:20.467Z" },
    { rank: 10, member_id: 101, name: "Arko Fingo", joined_at: "2026-09-13T13:19:22.070Z" },
  ],
};

function resolveSiteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/\/+$/, "")}`;
  }
  return "https://naturaseven.com";
}

export const SITE_ORIGIN = resolveSiteOrigin();



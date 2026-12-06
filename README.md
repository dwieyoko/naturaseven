# Natura Seven — Website Resmi & Katalog Channa Seven

Website komersial modern untuk **Natura Seven** (`PT Tujuh Pilar Mulia`, Yogyakarta) dengan fokus konversi pembelian **Channa Seven** langsung melalui WhatsApp resmi admin (`628211048877`) serta pengenalan program kemitraan.

## Tech Stack

- **Framework**: Next.js `16.5.0` (App Router, `cacheComponents: true`, `partialPrefetching: true`)
- **UI & Bahasa**: React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3`
- **Komponen**: `shadcn` (`@base-ui/react`) + `lucide-react`
- **Tipografi**: `Nunito` (`next/font/google`)
- **Desain**: Tema dominan Midnight/Royal Navy (`#0B1528` → `#132648` → `#1D3866`) dengan permukaan terang `#EFF4FB` / `#FFFFFF` dan radius seragam `10px`.

## Struktur Halaman (App Router)

- `/` — Beranda (Hero Slider fullwidth otomatis, Trust Indicators, Bento Nutrisi, Detail Produk, Komposisi, Cara Konsumsi, Harga & CTA WhatsApp, Video Testimoni Resmi, FAQ, Preview Kemitraan)
- `/produk` — Katalog & spesifikasi lengkap Channa Seven (`POM TR263016481`)
- `/berita` & `/berita/[id]` — Referensi kesehatan dan artikel edukasi
- `/peringkat` & `/kemitraan` — Informasi paket kemitraan (Reguler & VIP), panduan mitra, papan peringkat, dan FAQ kemitraan
- `/tentang` — Profil `PT Tujuh Pilar Mulia`, kontak resmi, jam operasional, dan form kirim pesan ke WhatsApp
- `/sitemap.xml` & `/robots.txt` — Metadata SEO otomatis via `src/app/sitemap.ts` dan `src/app/robots.ts`

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

### Perintah Verifikasi

```bash
npm run lint
npm exec tsc -- --noEmit
npm run build
npm run test:e2e
```

## Variabel Lingkungan Opsional

- `NEXT_PUBLIC_SITE_URL` — URL kanonikal produksi (misal `https://naturaseven.com`), digunakan pada `metadataBase`, `sitemap.xml`, dan `robots.txt` (default fallback ke `VERCEL_PROJECT_PRODUCTION_URL` atau `https://naturaseven.com`).
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — ID Google Analytics 4 opsional untuk menerima event konversi (`whatsapp_click`, `partnership_click`, `product_info_open`) tanpa menyimpan PII.

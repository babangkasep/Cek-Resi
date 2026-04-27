# Cek Resi

Web app untuk melacak resi pengiriman dari berbagai kurir di Indonesia (JNE, J&T, SiCepat, POS Indonesia, TIKI, AnterAja, Wahana, Ninja Xpress, Lion Parcel, SPX/Shopee Express). Dibangun dengan **Next.js 14**, **TypeScript**, dan **Tailwind CSS**, menggunakan [BinderByte API](https://binderbyte.com) sebagai sumber data tracking.

> **Catatan SPX:** BinderByte belum mendukung SPX/Shopee Express. Untuk kurir ini, aplikasi akan mengarahkan pengguna ke halaman pelacakan resmi di [spx.co.id](https://spx.co.id) dengan nomor resi yang sudah diisi.

## Fitur

- Form pencarian resi dengan pemilih kurir
- Tampilan ringkasan paket (status, tanggal, asal, tujuan, pengirim, penerima)
- Riwayat perjalanan paket dalam timeline yang rapi
- Status badge berwarna (delivered / dalam proses / bermasalah)
- Responsive (mobile-first) dan mendukung dark mode otomatis
- **Mode demo** — aplikasi tetap bisa dijalankan tanpa API key untuk preview UI

## Setup Lokal

### Prasyarat

- Node.js 18.17+ (disarankan Node 20+)
- npm 9+ (atau pnpm/yarn)

### Langkah

```bash
# 1. Install dependencies
npm install

# 2. Salin contoh environment
cp .env.example .env.local

# 3. (Opsional) Isi BINDERBYTE_API_KEY di .env.local
#    Daftar gratis di https://binderbyte.com/auth/register

# 4. Jalankan dev server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variabel             | Wajib | Deskripsi                                                                                |
| -------------------- | ----- | ---------------------------------------------------------------------------------------- |
| `BINDERBYTE_API_KEY` | Tidak | API key dari [BinderByte](https://binderbyte.com). Jika kosong, aplikasi berjalan mode demo. |

## API Endpoint Internal

```
GET /api/track?awb=<nomor_resi>&courier=<kode_kurir>
```

Kode kurir yang didukung: `jne`, `jnt`, `sicepat`, `pos`, `tiki`, `anteraja`, `wahana`, `ninja`, `lion`, `spx`.

Untuk `spx`, response akan mengandung field `fallback` (bukan `data`) dengan URL menuju halaman pelacakan resmi SPX.

Contoh:

```bash
curl "http://localhost:3000/api/track?awb=JP6961181926&courier=jnt"
```

## Scripts

- `npm run dev` — jalankan dev server
- `npm run build` — build production
- `npm start` — jalankan production server (perlu `npm run build` dulu)
- `npm run lint` — jalankan ESLint
- `npm run typecheck` — jalankan TypeScript checker

## Deploy

### Vercel (rekomendasi)

1. Push repo ke GitHub.
2. Import project di [vercel.com](https://vercel.com/new).
3. Tambahkan environment variable `BINDERBYTE_API_KEY` di dashboard Vercel.
4. Deploy.

Aplikasi juga bisa dijalankan di platform Node.js manapun yang mendukung Next.js (Railway, Fly.io, self-host, dll).

## Struktur Proyek

```
src/
├── app/
│   ├── api/track/route.ts   # API route — proxy ke BinderByte
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx             # Halaman utama
├── components/
│   ├── TrackingForm.tsx     # Form input resi (client component)
│   └── TrackingResult.tsx   # Tampilan hasil tracking
└── lib/
    ├── couriers.ts          # Daftar kurir & helper
    ├── demoData.ts          # Data dummy untuk mode demo
    └── types.ts             # Tipe response tracking
```

## Lisensi

MIT

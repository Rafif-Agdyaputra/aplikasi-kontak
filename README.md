# Aplikasi Kontak

Aplikasi CRUD kontak berbasis web yang dibangun dengan **Next.js 15**, **Redux Toolkit**, dan **Tailwind CSS**.

## Fitur

- Daftar Kontak — Tampil semua kontak dengan pencarian real-time & pengelompokan per huruf
- Tambah Kontak — Form dengan validasi (nama, telepon, email, alamat)
- Detail Kontak — Lihat informasi lengkap per kontak
- Edit Kontak — Ubah data kontak langsung di halaman detail
- Hapus Kontak — Konfirmasi modal sebelum menghapus
- Redux State Management — Semua state dikelola via Redux Toolkit
- Unit Test — Menggunakan Jest & React Testing Library

## Teknologi

- Next.js 15 (App Router)
- Redux Toolkit + React Redux
- Tailwind CSS v4
- Axios
- Lucide React (ikon)
- Jest + React Testing Library

## Struktur Proyek

```
aplikasi-kontak/
├── app/
│   ├── layout.tsx
│   ├── page.tsx              # Redirect ke /kontak
│   └── kontak/
│       ├── layout.tsx
│       ├── page.tsx          # Daftar kontak
│       ├── tambah/page.tsx   # Tambah kontak
│       └── [id]/page.tsx     # Detail & edit kontak
├── components/
│   ├── Navbar.tsx
│   ├── KontakForm.tsx
│   ├── KontakKartu.tsx
│   ├── ModalHapus.tsx
│   └── ReduxProvider.tsx
├── lib/
│   ├── types.ts
│   ├── api/kontakApi.ts
│   └── store/
│       ├── store.ts
│       ├── kontakSlice.ts
│       └── hooks.ts
└── __tests__/
    ├── kontakSlice.test.ts
    ├── KontakForm.test.tsx
    └── KontakKartu.test.tsx
```

## Cara Menjalankan

```bash
npm install
npm run dev        # Development: http://localhost:3000
npm run build      # Build production
npm test           # Unit test
npm run test:coverage  # Test + coverage
```

## Routing

| URL | Halaman |
|-----|---------|
| `/` | Redirect ke `/kontak` |
| `/kontak` | Daftar semua kontak |
| `/kontak/tambah` | Form tambah kontak baru |
| `/kontak/[id]` | Detail & edit kontak |

## API

`https://contact.herokuapp.com/contact`

| Method | Endpoint | Keterangan |
|--------|----------|------------|
| GET | `/contact` | Ambil semua kontak |
| GET | `/contact/:id` | Ambil satu kontak |
| POST | `/contact` | Buat kontak baru |
| PUT | `/contact/:id` | Perbarui kontak |
| DELETE | `/contact/:id` | Hapus kontak |

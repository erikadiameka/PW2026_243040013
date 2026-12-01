# Pertemuan 4 — Data Fetching dan Route Handlers

Aplikasi KopiKampus untuk mempraktikkan Next.js App Router, mengambil data
dari API publik, dan membuat API CRUD dengan Route Handlers.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Fitur praktikum

- Halaman utama mengambil daftar menu dari `GET /api/menu`.
- Tambah menu melalui `POST /api/menu`.
- Data awal berisi empat menu dengan kategori Kopi, Non-Kopi, dan Camilan.
- Detail menu tersedia melalui `GET /api/menu/[id]`.
- Ubah ketersediaan menu melalui `PATCH /api/menu/[id]`.
- Hapus menu melalui `DELETE /api/menu/[id]`.
- Halaman `/inspirasi` mengambil resep dari DummyJSON di Server Component dan
  menampilkan konten dengan Suspense.
- Validasi request mengembalikan status `400` untuk input tidak valid dan `404`
  untuk menu yang tidak ditemukan.
- File `loading.tsx` dan `error.tsx` memberikan tampilan saat pemuatan dan saat
  terjadi kegagalan.

Contoh body untuk `POST /api/menu`:

```json
{
  "nama": "Es Kopi Susu",
  "kategori": "Minuman",
  "harga": 25000,
  "deskripsi": "Espresso, susu, dan gula aren."
}
```

Menu disimpan dalam array di memori server sebagai contoh Route Handler, bukan
database persisten. Data dapat kembali ke nilai awal setelah server dimulai
ulang dan tidak cocok untuk penyimpanan produksi.

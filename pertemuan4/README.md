# Pertemuan 4 — Dapur Jelajah

Aplikasi katalog kuliner rumahan untuk mempraktikkan Next.js App Router,
mengambil data resep dari API publik, dan membuat API CRUD dengan Route Handlers.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Fitur praktikum

- Halaman utama Dapur Jelajah mengelola katalog makanan dari `GET /api/menu`.
- Tambah menu melalui `POST /api/menu`.
- Data awal berisi empat menu makanan, minuman, dan camilan.
- Detail menu tersedia melalui `GET /api/menu/[id]`.
- Ubah harga dan ketersediaan menu melalui `PATCH /api/menu/[id]`.
- Hapus menu melalui `DELETE /api/menu/[id]`.
- Halaman `/inspirasi` mengambil resep dari DummyJSON di Server Component dan
  menampilkan konten dengan Suspense. Klik resep untuk melihat bahan dan
  langkah memasaknya di `/inspirasi/[id]`.
- Validasi request mengembalikan status `400` untuk input tidak valid dan `404`
  untuk menu yang tidak ditemukan.
- File `loading.tsx` dan `error.tsx` memberikan tampilan saat pemuatan dan saat
  terjadi kegagalan.

Contoh body untuk `POST /api/menu`:

```json
{
  "nama": "Nasi Uduk Komplit",
  "kategori": "Makanan",
  "harga": 25000,
  "deskripsi": "Nasi uduk dengan lauk dan sambal."
}
```

Contoh body untuk mengubah harga menu melalui `PATCH /api/menu/1`:

```json
{
  "harga": 30000
}
```

Untuk dokumentasi praktikum, uji endpoint di atas melalui Postman dan simpan
screenshot request serta respons `200 OK` sebagai bukti pengujian.

Menu disimpan dalam array di memori server sebagai contoh Route Handler, bukan
database persisten. Data dapat kembali ke nilai awal setelah server dimulai
ulang dan tidak cocok untuk penyimpanan produksi.

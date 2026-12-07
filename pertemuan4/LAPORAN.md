# Laporan Praktikum Pertemuan 4

## Dapur Jelajah

Dapur Jelajah adalah aplikasi katalog kuliner rumahan yang dibuat dengan
Next.js App Router. Halaman utama mengelola menu secara interaktif, sedangkan
halaman inspirasi mengambil data resep dari DummyJSON pada Server Component.
Tema kuliner rumahan dipilih agar berbeda dari contoh kafe dan perpustakaan.

## Fitur dan implementasi

- CRUD katalog melalui Route Handlers `/api/menu` dan `/api/menu/[id]`.
- Ubah harga dan ketersediaan menggunakan `PATCH /api/menu/[id]`.
- Validasi request mengembalikan `400`; ID menu yang tidak tersedia
  mengembalikan `404`.
- Daftar resep ditampilkan di `/inspirasi`; detail bahan dan langkah tersedia
  di `/inspirasi/[id]`. ID yang tidak valid diarahkan ke tampilan not-found.
- `loading.tsx` dan `error.tsx` menangani status pemuatan dan kegagalan.

## Hasil uji

Pengujian dilakukan pada server lokal produksi:

| Skenario | Hasil |
| --- | --- |
| `GET /api/menu` | `200 OK` |
| `PATCH /api/menu/1` dengan `{"harga":30000}` | `200 OK`, harga berubah |
| `PATCH /api/menu/1` dengan harga negatif | `400 Bad Request` |
| `PATCH /api/menu/9999` dengan JSON valid | `404 Not Found` |
| `GET /inspirasi/1` | `200 OK`, detail resep tampil |
| `GET /inspirasi/abc` | UI not-found tampil |

## Bukti screenshot

Lampirkan screenshot halaman katalog dan detail resep dari browser, serta
screenshot pengujian Postman untuk `PATCH /api/menu/1` yang memperlihatkan
request JSON dan respons `200 OK`. Request Postman:

- Method: `PATCH`
- URL: `http://localhost:3000/api/menu/1`
- Header: `Content-Type: application/json`
- Body (raw JSON): `{"harga":30000}`

Screenshot Postman perlu diambil setelah menjalankan aplikasi dan mengirim
request tersebut di Postman.

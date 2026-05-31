# Tugas REST API - ExpressJS

## Cara Menjalankan
npm install
npm run dev

## Endpoint API

| Method | URL | Keterangan |
|--------|-----|------------|
| GET | /api/products | Tampilkan semua produk |
| POST | /api/products | Tambah produk baru |
| PUT | /api/products/:id | Update harga & stok |
| DELETE | /api/products/:id | Hapus produk |

## Contoh Request POST
{
  "name": "Buku Tulis",
  "price": 5000,
  "stock": 100,
  "category": "Alat Tulis"
}
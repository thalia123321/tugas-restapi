const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [];
let nextId = 1;

// GET - Tampilkan semua produk
app.get('/api/products', (req, res) => {
  res.status(200).json({ success: true, data: products });
});

// POST - Tambah produk baru
app.post('/api/products', (req, res) => {
  const { name, price, stock, category } = req.body;

  if (!name || price === undefined || stock === undefined || !category) {
    return res.status(400).json({ success: false, message: 'Semua field wajib diisi' });
  }

  const newProduct = { id: nextId++, name, price, stock, category };
  products.push(newProduct);

  res.status(201).json({ success: true, message: 'Produk ditambahkan', data: newProduct });
});

// PUT - Update harga & stok berdasarkan ID
app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { price, stock } = req.body;

  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });

  if (price !== undefined) products[index].price = price;
  if (stock !== undefined) products[index].stock = stock;

  res.status(200).json({ success: true, message: 'Produk diupdate', data: products[index] });
});

// DELETE - Hapus produk berdasarkan ID
app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });

  const deleted = products.splice(index, 1)[0];
  res.status(200).json({ success: true, message: 'Produk dihapus', data: deleted });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
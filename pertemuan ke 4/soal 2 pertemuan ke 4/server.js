

const express = require('express');
const app = express();


app.use(express.json());


const daftarBuku = [
  { id: 1, judul: 'Laskar Pelangi', harga: 85000, stok: 5, kategori: 'Novel' },
  { id: 2, judul: 'Filosofi Teras', harga: 98000, stok: 0, kategori: 'Self-Help' },
  { id: 3, judul: 'Atomic Habits', harga: 120000, stok: 3, kategori: 'Self-Help' },
  { id: 4, judul: 'Bumi Manusia', harga: 105000, stok: 2, kategori: 'Novel' },
];


function isAngka(x) {
  return typeof x === 'number' && !Number.isNaN(x);
}


function isTeksTidakKosong(x) {
  return typeof x === 'string' && x.trim() !== '';
}


app.get('/buku', (req, res) => {
  const { kategori, tersedia } = req.query;


  let hasil = daftarBuku;

  if (kategori) {
    hasil = hasil.filter((b) => b.kategori.toLowerCase() === kategori.toLowerCase());
  }

  if (tersedia === 'true') {
    hasil = hasil.filter((b) => b.stok > 0);
  }

  res.json(hasil);
});


app.get('/statistik', (req, res) => {
  const jumlahJudul = daftarBuku.length;

  const totalHarga = daftarBuku.reduce((jumlah, b) => jumlah + b.harga, 0);

  const jumlahTersedia = daftarBuku.filter((b) => b.stok > 0).length;

  res.json({ jumlahJudul, totalHarga, jumlahTersedia });
});

app.get('/buku/:id', (req, res) => {
  const id = Number(req.params.id);


  const buku = daftarBuku.find((b) => b.id === id);

  if (!buku) {
    return res.status(404).json({ pesan: 'Buku tidak ditemukan' });
  }

  res.json(buku);
});


app.post('/buku', (req, res) => {
  const { judul, harga, stok, kategori } = req.body;

  // Validasi sesuai soal
  if (!isTeksTidakKosong(judul)) {
    return res.status(400).json({ pesan: 'judul wajib berupa teks tidak kosong' });
  }
  if (!isTeksTidakKosong(kategori)) {
    return res.status(400).json({ pesan: 'kategori wajib berupa teks tidak kosong' });
  }
  if (!isAngka(harga) || harga <= 0) {
    return res.status(400).json({ pesan: 'harga harus berupa angka lebih dari 0' });
  }
  if (!isAngka(stok) || stok < 0) {
    return res.status(400).json({ pesan: 'stok harus berupa angka 0 atau lebih' });
  }

  const idBaru = daftarBuku.length > 0 ? Math.max(...daftarBuku.map((b) => b.id)) + 1 : 1;

  const bukuBaru = { id: idBaru, judul: judul.trim(), harga, stok, kategori: kategori.trim() };

  daftarBuku.push(bukuBaru);

  res.status(201).json(bukuBaru);
});

app.put('/buku/:id', (req, res) => {
  const id = Number(req.params.id);
  const buku = daftarBuku.find((b) => b.id === id);

  if (!buku) {
    return res.status(404).json({ pesan: 'Buku tidak ditemukan' });
  }

  const { judul, harga, stok, kategori } = req.body;

  if (harga !== undefined && (!isAngka(harga) || harga <= 0)) {
    return res.status(400).json({ pesan: 'harga harus berupa angka lebih dari 0' });
  }
  if (stok !== undefined && (!isAngka(stok) || stok < 0)) {
    return res.status(400).json({ pesan: 'stok harus berupa angka 0 atau lebih' });
  }

  if (judul !== undefined) buku.judul = judul;
  if (kategori !== undefined) buku.kategori = kategori;
  if (harga !== undefined) buku.harga = harga;
  if (stok !== undefined) buku.stok = stok;

  res.json(buku);
});


app.delete('/buku/:id', (req, res) => {
  const id = Number(req.params.id);

  const index = daftarBuku.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ pesan: 'Buku tidak ditemukan' });
  }

  const [bukuDihapus] = daftarBuku.splice(index, 1);

  res.json({ pesan: 'Buku berhasil dihapus', buku: bukuDihapus });
});


app.post('/buku/:id/beli', (req, res) => {
  const id = Number(req.params.id);
  const buku = daftarBuku.find((b) => b.id === id);


  if (!buku) {
    return res.status(404).json({ pesan: 'Buku tidak ditemukan' });
  }


  if (buku.stok <= 0) {
    return res.status(400).json({ pesan: 'Gagal: Buku tidak tersedia atau stok habis!' });
  }

  buku.stok -= 1;
  res.status(200).json({
    pesan: `Pembayaran berhasil untuk buku: ${buku.judul}`,
    sisaStok: buku.stok,
  });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

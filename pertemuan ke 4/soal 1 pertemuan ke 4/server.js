
const express = require('express');

const app = express();



app.get('/kali/:a/:b', (req, res) => {

  const a = Number(req.params.a);
  const b = Number(req.params.b);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return res.status(400).json({ pesan: 'a dan b harus berupa angka' });
  }

  res.json({ a: a, b: b, hasil: a * b });
});

app.get('/sapa', (req, res) => {

  const nama = req.query.nama;

  if (!nama) {
    return res.status(400).json({ pesan: 'Query nama wajib diisi, contoh: /sapa?nama=Budi' });
  }

  res.json({ pesan: `Halo, ${nama}!` });
});


app.post('/hitung-rata', (req, res) => {

  const nilai = req.body.nilai;

  if (!Array.isArray(nilai) || nilai.length === 0) {
    return res.status(400).json({ pesan: 'nilai harus berupa array dan tidak boleh kosong' });
  }


  const semuaAngka = nilai.every((n) => typeof n === 'number' && !Number.isNaN(n));
  if (!semuaAngka) {
    return res.status(400).json({ pesan: 'Semua isi nilai harus berupa angka' });
  }


  const total = nilai.reduce((jumlah, n) => jumlah + n, 0);
  const rata = total / nilai.length;

  res.json({ rata: rata });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

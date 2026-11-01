(function () {

const produk = [
  { nama: 'Pensil', harga: 2000, stok: 10 },
  { nama: 'Buku', harga: 8000, stok: 0 },
  { nama: 'Penghapus', harga: 1500, stok: 5 },
];

let ada = produk.filter(p => p.stok > 0).map(p => p.nama);
console.log(ada);

let cari = produk.find(p => p.nama === 'Penghapus');
console.log(cari);

produk.forEach(p => {
  console.log(p.nama + ' - Rp' + p.harga);
});

function tunggu(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

async function langkah() {
  console.log('Mulai');
  await tunggu(1000);
  console.log('Langkah 1');
  await tunggu(1000);
  console.log('Selesai');
}

function cekStok(jumlah) {
  return new Promise((resolve, reject) => {
    if (jumlah > 0) {
      resolve('stok ada');
    } else {
      reject('stok habis');
    }
  });
}

async function tes() {
  try {
    let hasil = await cekStok(0);
    console.log(hasil);
  } catch (err) {
    console.log(err);
  }
}

const daftarBuku = [
  { judul: 'Laskar Pelangi', harga: 85000, stok: 5, kategori: 'Novel' },
  { judul: 'Filosofi Teras', harga: 98000, stok: 0, kategori: 'Self-Help' },
  { judul: 'Atomic Habits', harga: 120000, stok: 3, kategori: 'Self-Help' },
  { judul: 'Bumi Manusia', harga: 105000, stok: 2, kategori: 'Novel' },
];

let bukuAda = daftarBuku.filter(b => b.stok > 0).map(b => b.judul);
console.log(bukuAda);

let total = daftarBuku.reduce((a, b) => a + b.harga, 0);
console.log(total);

daftarBuku.forEach(b => {
  console.log(b.judul + ' - Rp' + b.harga + ' (Stok: ' + b.stok + ')');
});

function prosesPembayaran(judulBuku) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let buku = daftarBuku.find(b => b.judul === judulBuku);
      if (buku && buku.stok > 0) {
        resolve('Pembayaran berhasil untuk buku: ' + buku.judul);
      } else {
        reject('Gagal: Buku tidak tersedia atau stok habis!');
      }
    }, 1500);
  });
}

async function transaksiToko() {
  try {
    let a = await prosesPembayaran('Atomic Habits');
    console.log(a);
  } catch (err) {
    console.log(err);
  }
  try {
    let b = await prosesPembayaran('Filosofi Teras');
    console.log(b);
  } catch (err) {
    console.log(err);
  }
}

async function main() {
  await langkah();
  await tes();
  await transaksiToko();
}
main();

})();

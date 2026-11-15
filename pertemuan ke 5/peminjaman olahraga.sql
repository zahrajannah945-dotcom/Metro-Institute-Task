
CREATE TABLE anggota (
    id_anggota INT AUTO_INCREMENT PRIMARY KEY,
    nama_anggota VARCHAR(100) NOT NULL,
    no_hp VARCHAR(15) NOT NULL,
    alamat VARCHAR(150) NOT NULL
);

CREATE TABLE petugas (
    id_petugas INT AUTO_INCREMENT PRIMARY KEY,
    nama_petugas VARCHAR(100) NOT NULL,
    no_hp VARCHAR(15) NOT NULL
);

CREATE TABLE alat (
    id_alat INT AUTO_INCREMENT PRIMARY KEY,
    nama_alat VARCHAR(100) NOT NULL,
    kategori VARCHAR(50) NOT NULL,
    stok INT NOT NULL
);

CREATE TABLE peminjaman (
    id_peminjaman INT AUTO_INCREMENT PRIMARY KEY,
    id_anggota INT NOT NULL,
    id_petugas INT NOT NULL,
    tanggal_pinjam DATE NOT NULL,
    tanggal_kembali DATE NOT NULL,
    status_peminjaman VARCHAR(20) NOT NULL,

    FOREIGN KEY (id_anggota)
        REFERENCES anggota(id_anggota),

    FOREIGN KEY (id_petugas)
        REFERENCES petugas(id_petugas)
);

CREATE TABLE detail_peminjaman (
    id_detail INT AUTO_INCREMENT PRIMARY KEY,
    id_peminjaman INT NOT NULL,
    id_alat INT NOT NULL,
    jumlah INT NOT NULL,

    UNIQUE (id_peminjaman, id_alat),

    FOREIGN KEY (id_peminjaman)
        REFERENCES peminjaman(id_peminjaman),

    FOREIGN KEY (id_alat)
        REFERENCES alat(id_alat)
);

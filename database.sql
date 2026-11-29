CREATE DATABASE IF NOT EXISTS todo_db;
USE todo_db;

CREATE TABLE users (
  id_user INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','user') DEFAULT 'user'
);

CREATE TABLE kategori (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL
);

CREATE TABLE tugas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(150) NOT NULL,
  selesai BOOLEAN DEFAULT FALSE,
  kategori_id INT NOT NULL,
  FOREIGN KEY (kategori_id) REFERENCES kategori(id)
);

INSERT INTO kategori (nama) VALUES ('Kuliah'), ('Rumah');
INSERT INTO tugas (judul, kategori_id) VALUES ('Kerjakan tugas backend', 1), ('Cuci piring', 2);

-- Query untuk menampilkan hasil (JOIN)
SELECT t.id, t.judul, k.nama AS kategori
FROM tugas t JOIN kategori k ON t.kategori_id = k.id;
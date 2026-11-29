const express = require('express');
const db = require('../config/db');
const crud = require('./crud');
const { sukses } = require('../utils/response');

const router = express.Router();

router.get('/', async (req, res) => {
  const cari = req.query.cari || '';
  const urut = ['id', 'judul'].includes(req.query.urut) ? req.query.urut : 'id';

  const [rows] = await db.query(
    `SELECT t.id, t.judul, t.selesai, k.nama AS kategori
     FROM tugas t JOIN kategori k ON t.kategori_id = k.id
     WHERE t.judul LIKE ?
     ORDER BY t.${urut}`,
    [`%${cari}%`]
  );
  sukses(res, 200, 'Berhasil', rows);
});

router.use('/', crud('tugas', ['judul', 'selesai', 'kategori_id']));

module.exports = router;
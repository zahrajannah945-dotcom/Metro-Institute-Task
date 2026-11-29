const express = require('express');
const db = require('../config/db');
const { verifyToken, requireRole } = require('../middleware/auth');
const { sukses, AppError } = require('../utils/response');

module.exports = (table, fields) => {
  const r = express.Router();

  const ambil = (body) => {
    const nilai = fields.map((f) => body[f]);
    if (nilai.some((v) => v === undefined)) throw new AppError('Data tidak lengkap', 422);
    return nilai;
  };

  r.get('/', async (req, res) => {
    const [rows] = await db.query(`SELECT * FROM ${table}`);
    sukses(res, 200, 'Berhasil', rows);
  });

  r.get('/:id', async (req, res) => {
    const [rows] = await db.query(`SELECT * FROM ${table} WHERE id = ?`, [req.params.id]);
    if (!rows.length) throw new AppError('Data tidak ditemukan', 404);
    sukses(res, 200, 'Berhasil', rows[0]);
  });

  r.post('/', verifyToken, async (req, res) => {
    const nilai = ambil(req.body);
    const [h] = await db.query(`INSERT INTO ${table} (${fields.join(',')}) VALUES (?)`, [nilai]);
    sukses(res, 201, 'Data ditambahkan', { id: h.insertId });
  });

  r.put('/:id', verifyToken, async (req, res) => {
    const nilai = ambil(req.body);
    const set = fields.map((f) => `${f} = ?`).join(', ');
    const [h] = await db.query(`UPDATE ${table} SET ${set} WHERE id = ?`, [...nilai, req.params.id]);
    if (!h.affectedRows) throw new AppError('Data tidak ditemukan', 404);
    sukses(res, 200, 'Data diubah');
  });

 r.delete('/:id', verifyToken, requireRole('admin'), async (req, res) => {
  const [h] = await db.query(`DELETE FROM ${table} WHERE id = ?`, [req.params.id]);
  if (!h.affectedRows) throw new AppError('Data tidak ditemukan', 404);
  sukses(res, 200, 'Data dihapus');
});

  return r;
};
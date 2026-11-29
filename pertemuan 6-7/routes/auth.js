const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { verifyToken } = require('../middleware/auth');
const { sukses, AppError } = require('../utils/response');

const router = express.Router();

router.post('/register', async (req, res) => {
  const { nama, email, password } = req.body;
  if (!nama || !email || !password) throw new AppError('Nama, email, password wajib diisi', 422);

  const hash = await bcrypt.hash(password, 10);
  const [h] = await db.query(
    'INSERT INTO users (nama, email, password) VALUES (?, ?, ?)',
    [nama, email, hash]
  );
  sukses(res, 201, 'Register berhasil', { id_user: h.insertId, nama, email, role: 'user' });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new AppError('Email dan password wajib diisi', 422);

  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  const user = rows[0];
  if (!user || !(await bcrypt.compare(password, user.password)))
    throw new AppError('Email atau password salah', 401);

  const token = jwt.sign({ id: user.id_user, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
  sukses(res, 200, 'Login berhasil', { token });
});

router.get('/me', verifyToken, (req, res) => {
  sukses(res, 200, 'Data pengguna', req.user);
});

module.exports = router;
const express = require('express');
const errorHandler = require('./middleware/errorHandler');
const { AppError } = require('./utils/response');

const app = express();
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/kategori', require('./routes/kategori'));
app.use('/api/tugas', require('./routes/tugas'));

app.use((req, res) => { throw new AppError('Route tidak ditemukan', 404); });
app.use(errorHandler);

module.exports = app;
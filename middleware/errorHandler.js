module.exports = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;

  if (err.code === 'ER_DUP_ENTRY') { status = 409; message = 'Data sudah ada'; }
  if (err.code === 'ER_NO_REFERENCED_ROW_2') { status = 400; message = 'Kategori tidak ditemukan'; }
  if (err.code === 'ER_ROW_IS_REFERENCED_2') { status = 409; message = 'Data masih dipakai tabel lain'; }
  if (status === 500) message = 'Terjadi kesalahan server';

  res.status(status).json({
    success: false,
    message,
    errors: status === 422 ? [message] : null,
  });
};
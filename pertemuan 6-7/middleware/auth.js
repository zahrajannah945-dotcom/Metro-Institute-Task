const jwt = require('jsonwebtoken');
const { AppError } = require('../utils/response');

exports.verifyToken = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.split(' ')[1]; // format: Bearer <token>
  if (!token) throw new AppError('Token tidak ada', 401);
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    throw new AppError('Token tidak valid atau kedaluwarsa', 401);
  }
};

exports.requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) throw new AppError('Akses ditolak', 403);
  next();
};
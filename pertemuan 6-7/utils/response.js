exports.sukses = (res, status, message, data = null) =>
  res.status(status).json({ success: true, message, data });

exports.AppError = class extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
};
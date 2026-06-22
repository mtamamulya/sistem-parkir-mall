const { verifyToken } = require('../utils/auth');

module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token)
    return res.status(401).json({ message: 'Akses ditolak. Silakan login terlebih dahulu.' });

  try {
    req.user = verifyToken(token);
    next();
  } catch (err) {
    if (err.message === 'Token kadaluarsa')
      return res.status(401).json({ message: 'Sesi habis. Silakan login ulang.', expired: true });
    return res.status(403).json({ message: 'Token tidak valid.' });
  }
};

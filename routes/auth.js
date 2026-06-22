const express  = require('express');
const router   = express.Router();
const User     = require('../models/User');
const authUtil = require('../utils/auth');
const authMw   = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: 'Username dan password wajib diisi.' });

    const user = await User.findOne({ username: username.toLowerCase().trim() });
    if (!user)
      return res.status(401).json({ message: 'Username atau password salah.' });

    const valid = authUtil.verifyPassword(password, user.password, user.salt);
    if (!valid)
      return res.status(401).json({ message: 'Username atau password salah.' });

    const token = authUtil.createToken({
      id: user._id.toString(),
      username: user.username,
      nama: user.nama,
      role: user.role,
    });

    res.json({ token, user: { username: user.username, nama: user.nama, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Terjadi kesalahan server.' });
  }
});

// GET /api/auth/verify  — cek apakah token masih valid
router.get('/verify', authMw, (req, res) => {
  res.json({ valid: true, user: req.user });
});

module.exports = router;

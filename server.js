const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app  = express();
const PORT = 3000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── MongoDB ───────────────────────────────────────────────────────────────────
mongoose.connect('mongodb://localhost:27017/sistem_parkir_mall')
  .then(() => console.log('✅ MongoDB connected: sistem_parkir_mall'))
  .catch(err => console.error('❌ MongoDB error:', err));

// ── Auth (public — tidak perlu token) ────────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));

// ── Protected routes (wajib token JWT) ───────────────────────────────────────
const auth = require('./middleware/auth');
app.use('/api/petugas',          auth, require('./routes/petugas'));
app.use('/api/kendaraan',        auth, require('./routes/kendaraan'));
app.use('/api/tarif-parkir',     auth, require('./routes/tarifParkir'));
app.use('/api/slot-parkir',      auth, require('./routes/slotParkir'));
app.use('/api/transaksi-parkir', auth, require('./routes/transaksiParkir'));

// ── Root ──────────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`   Buka: http://localhost:${PORT}/login.html`);
});

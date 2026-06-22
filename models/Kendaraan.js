const mongoose = require('mongoose');

const kendaraanSchema = new mongoose.Schema({
  no_plat:       { type: String, required: true, unique: true, trim: true },
  jenis:         { type: String, required: true, enum: ['Mobil', 'Motor'] },
  status_member: { type: String, required: true, enum: ['VIP', 'Member'] },
  nama_pemilik:  { type: String, required: true, trim: true },
  kontak_pemilik:{ type: String, trim: true },
  tgl_daftar:    { type: Date, default: Date.now }
}, { versionKey: false });

module.exports = mongoose.model('Kendaraan', kendaraanSchema, 'kendaraan');

const mongoose = require('mongoose');

const tarifParkirSchema = new mongoose.Schema({
  id_tarif:        { type: String, required: true, unique: true, trim: true },
  jenis_kendaraan: { type: String, required: true, enum: ['Mobil', 'Motor'] },
  status_member:   { type: String, required: true, enum: ['Reguler', 'Member', 'VIP'] },
  tarif_masuk:     { type: Number, required: true, min: 0 },
  tarif_per_jam:   { type: Number, required: true, min: 0 },
  keterangan:      { type: String, trim: true }
}, { versionKey: false });

module.exports = mongoose.model('TarifParkir', tarifParkirSchema, 'tarif_parkir');

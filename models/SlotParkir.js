const mongoose = require('mongoose');

const slotParkirSchema = new mongoose.Schema({
  kode_slot: { type: String, required: true, unique: true, trim: true },
  lantai:    { type: String, required: true, trim: true },
  jenis:     { type: String, required: true, enum: ['Mobil', 'Motor'] },
  status:    { type: String, required: true, enum: ['Tersedia', 'Terisi'], default: 'Tersedia' }
}, { versionKey: false });

module.exports = mongoose.model('SlotParkir', slotParkirSchema, 'slot_parkir');

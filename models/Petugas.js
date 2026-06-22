const mongoose = require('mongoose');

const petugasSchema = new mongoose.Schema({
  id_petugas:   { type: String, required: true, unique: true, trim: true },
  nama_petugas: { type: String, required: true, trim: true },
  shift:        { type: String, required: true, enum: ['Pagi', 'Siang', 'Malam'] },
  kontak:       { type: String, required: true, trim: true }
}, { versionKey: false });

module.exports = mongoose.model('Petugas', petugasSchema, 'petugas');

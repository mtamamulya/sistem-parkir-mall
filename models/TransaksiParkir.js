const mongoose = require('mongoose');

// ── Subdokumen embedded ───────────────────────────────────────────────────────
const kendaraanEmbedSchema = new mongoose.Schema({
  id_kendaraan_asli: { type: mongoose.Schema.Types.ObjectId, ref: 'Kendaraan' },
  no_plat:           { type: String, trim: true },
  jenis:             { type: String },          // 'Mobil' | 'Motor'
  status_member:     { type: String },          // 'VIP' | 'Member' | 'Reguler'
  nama_pemilik:      { type: String, trim: true }
}, { _id: false });

const slotEmbedSchema = new mongoose.Schema({
  kode_slot: { type: String, trim: true },
  lantai:    { type: String, trim: true },
  jenis:     { type: String }                   // 'Mobil' | 'Motor'
}, { _id: false });

const petugasEmbedSchema = new mongoose.Schema({
  id_petugas_asli: { type: mongoose.Schema.Types.ObjectId, ref: 'Petugas' },
  id_petugas:      { type: String, trim: true },
  nama:            { type: String, trim: true },
  shift:           { type: String }
}, { _id: false });

// ── Schema utama ──────────────────────────────────────────────────────────────
const transaksiParkirSchema = new mongoose.Schema({
  no_transaksi:    { type: String, required: true, unique: true, trim: true },
  kendaraan:       { type: kendaraanEmbedSchema, required: true },   // embedded
  slot:            { type: slotEmbedSchema,      required: true },   // embedded
  petugas_masuk:   { type: petugasEmbedSchema,   required: true },   // embedded
  waktu_masuk:     { type: Date, required: true },
  waktu_keluar:    { type: Date, default: null },
  petugas_keluar:  { type: petugasEmbedSchema, default: null },      // embedded (nullable)
  durasi_menit:    { type: Number, default: null },
  biaya:           { type: Number, default: null },
  status_bayar:    { type: String, enum: ['Lunas', 'Belum'], default: 'Belum' },
  status_transaksi:{ type: String, enum: ['Aktif', 'Selesai'], default: 'Aktif' }
}, { versionKey: false });

module.exports = mongoose.model('TransaksiParkir', transaksiParkirSchema, 'transaksi_parkir');

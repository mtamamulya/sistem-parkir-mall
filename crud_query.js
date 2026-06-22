const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/sistem_parkir_mall')
  .then(() => console.log('Terhubung ke MongoDB...'))
  .catch(err => console.error('Koneksi Gagal:', err));

// ── Schema Petugas ────────────────────────────────────────────────────────────
const PetugasSchema = new mongoose.Schema({
  id_petugas:   String,
  nama_petugas: String,
  shift:        String,
  kontak:       String,
});
const Petugas = mongoose.model('Petugas', PetugasSchema, 'petugas');

// ── Schema Kendaraan ──────────────────────────────────────────────────────────
const KendaraanSchema = new mongoose.Schema({
  no_plat:        String,
  jenis:          String,
  status_member:  String,
  nama_pemilik:   String,
  kontak_pemilik: String,
  tgl_daftar:     { type: Date, default: Date.now },
});
const Kendaraan = mongoose.model('Kendaraan', KendaraanSchema, 'kendaraan');

// ── Schema Tarif Parkir ───────────────────────────────────────────────────────
const TarifSchema = new mongoose.Schema({
  id_tarif:        String,
  jenis_kendaraan: String,
  status_member:   String,
  tarif_masuk:     Number,
  tarif_per_jam:   Number,
  keterangan:      String,
});
const TarifParkir = mongoose.model('TarifParkir', TarifSchema, 'tarif_parkir');

// ── Schema Slot Parkir ────────────────────────────────────────────────────────
const SlotSchema = new mongoose.Schema({
  kode_slot: String,
  lantai:    String,
  jenis:     String,
  status:    String,
});
const SlotParkir = mongoose.model('SlotParkir', SlotSchema, 'slot_parkir');

// ── Schema Transaksi Parkir (Embedded Document) ───────────────────────────────
const TransaksiSchema = new mongoose.Schema({
  no_transaksi: String,
  kendaraan: {                              // embedded document kendaraan
    id_kendaraan_asli: mongoose.Schema.Types.ObjectId,
    no_plat:           String,
    jenis:             String,
    status_member:     String,
    nama_pemilik:      String,
  },
  slot: {                                   // embedded document slot
    kode_slot: String,
    lantai:    String,
    jenis:     String,
  },
  petugas_masuk: {                          // embedded document petugas masuk
    id_petugas_asli: mongoose.Schema.Types.ObjectId,
    id_petugas:      String,
    nama:            String,
    shift:           String,
  },
  waktu_masuk:      { type: Date, default: Date.now },
  waktu_keluar:     Date,
  petugas_keluar:   {                       // embedded document petugas keluar
    id_petugas_asli: mongoose.Schema.Types.ObjectId,
    id_petugas:      String,
    nama:            String,
    shift:           String,
  },
  durasi_menit:     Number,
  biaya:            Number,
  status_bayar:     String,
  status_transaksi: String,
});
const TransaksiParkir = mongoose.model('TransaksiParkir', TransaksiSchema, 'transaksi_parkir');

// ════════════════════════════════════════════════════════════════════════════
// GANTI MODE DI BAWAH INI SESUAI OPERASI YANG INGIN DIJALANKAN
// Pilihan: INSERT_PETUGAS | INSERT_KENDARAAN | INSERT_TARIF |
//          INSERT_SLOT   | INSERT_TRANSAKSI  | READ | UPDATE | DELETE
// ════════════════════════════════════════════════════════════════════════════
const MODE = "INSERT_PETUGAS";

switch (MODE) {

  // ── INSERT PETUGAS ──────────────────────────────────────────────────────────
  case "INSERT_PETUGAS":
    const dataPetugas = [
      { id_petugas: "P021", nama_petugas: "Raka Pratama",  shift: "Pagi",  kontak: "081200000021" },
      { id_petugas: "P022", nama_petugas: "Sari Melati",   shift: "Siang", kontak: "081200000022" },
    ];
    Petugas.insertMany(dataPetugas)
      .then(res => console.log("PETUGAS BERHASIL DIMASUKKAN:", res))
      .catch(err => console.error(err));
    break;

  // ── INSERT KENDARAAN ────────────────────────────────────────────────────────
  case "INSERT_KENDARAAN":
    const dataKendaraan = [
      { no_plat: "H 9999 ZZ", jenis: "Mobil",  status_member: "VIP",    nama_pemilik: "Budi Hartono",  kontak_pemilik: "08130000001" },
      { no_plat: "K 1111 AA", jenis: "Motor",  status_member: "Member", nama_pemilik: "Siti Rahayu",   kontak_pemilik: "08130000002" },
    ];
    Kendaraan.insertMany(dataKendaraan)
      .then(res => console.log("KENDARAAN BERHASIL DIMASUKKAN:", res))
      .catch(err => console.error(err));
    break;

  // ── INSERT TARIF PARKIR ─────────────────────────────────────────────────────
  case "INSERT_TARIF":
    const dataTarif = [
      { id_tarif: "T007", jenis_kendaraan: "Mobil", status_member: "Reguler", tarif_masuk: 5000, tarif_per_jam: 3000, keterangan: "Tarif umum mobil" },
      { id_tarif: "T008", jenis_kendaraan: "Motor", status_member: "VIP",     tarif_masuk: 0,    tarif_per_jam: 0,    keterangan: "Motor VIP gratis" },
    ];
    TarifParkir.insertMany(dataTarif)
      .then(res => console.log("TARIF BERHASIL DIMASUKKAN:", res))
      .catch(err => console.error(err));
    break;

  // ── INSERT SLOT PARKIR ──────────────────────────────────────────────────────
  case "INSERT_SLOT":
    const dataSlot = [
      { kode_slot: "Z01", lantai: "Roof", jenis: "Mobil", status: "Tersedia" },
      { kode_slot: "Z02", lantai: "Roof", jenis: "Mobil", status: "Tersedia" },
    ];
    SlotParkir.insertMany(dataSlot)
      .then(res => console.log("SLOT BERHASIL DIMASUKKAN:", res))
      .catch(err => console.error(err));
    break;

  // ── INSERT TRANSAKSI (Embedded Document) ────────────────────────────────────
  case "INSERT_TRANSAKSI":
    // Fetch data dulu lalu embed ke transaksi
    Promise.all([
      Kendaraan.findOne({ no_plat: "B 1234 BS" }),
      SlotParkir.findOne({ kode_slot: "A03", status: "Tersedia" }),
      Petugas.findOne({ id_petugas: "P001" }),
    ]).then(([kendaraan, slot, petugas]) => {
      const dataTransaksi = new TransaksiParkir({
        no_transaksi: "TRX-003",
        kendaraan: {
          id_kendaraan_asli: kendaraan._id,    // reference ObjectId
          no_plat:           kendaraan.no_plat,
          jenis:             kendaraan.jenis,
          status_member:     kendaraan.status_member,
          nama_pemilik:      kendaraan.nama_pemilik,
        },
        slot: {
          kode_slot: slot.kode_slot,
          lantai:    slot.lantai,
          jenis:     slot.jenis,
        },
        petugas_masuk: {
          id_petugas_asli: petugas._id,        // reference ObjectId
          id_petugas:      petugas.id_petugas,
          nama:            petugas.nama_petugas,
          shift:           petugas.shift,
        },
        waktu_masuk:      new Date(),
        status_bayar:     "Belum",
        status_transaksi: "Aktif",
      });
      return dataTransaksi.save();
    })
    .then(res => console.log("TRANSAKSI BERHASIL DIMASUKKAN:", res))
    .catch(err => console.error(err));
    break;

  // ── READ ────────────────────────────────────────────────────────────────────
  case "READ":
    TransaksiParkir.find({ status_transaksi: "Aktif" })
      .then(data => console.log("TRANSAKSI AKTIF:", data))
      .catch(err => console.error(err));
    break;

  // ── UPDATE ──────────────────────────────────────────────────────────────────
  case "UPDATE":
    Petugas.updateOne(
      { id_petugas: "P001" },
      { $set: { kontak: "089999999999" } }
    )
    .then(() => console.log("UPDATE BERHASIL"))
    .catch(err => console.error(err));
    break;

  // ── DELETE ──────────────────────────────────────────────────────────────────
  case "DELETE":
    SlotParkir.deleteOne({ kode_slot: "Z01" })
      .then(() => console.log("DELETE BERHASIL"))
      .catch(err => console.error(err));
    break;
}

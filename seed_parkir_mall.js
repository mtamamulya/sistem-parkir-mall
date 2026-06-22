// ============================================================
// SEED SCRIPT - sistem_parkir_mall
// Jalankan dengan: mongosh sistem_parkir_mall seed_parkir_mall.js
// Atau dari mongosh shell: load("seed_parkir_mall.js")
// ============================================================

use("sistem_parkir_mall");

// ============================================================
// 1. PETUGAS (mengganti data lama, 20 dokumen)
// ============================================================
db.petugas.drop();
db.petugas.insertMany([
  { id_petugas: "P001", nama_petugas: "Budi Santoso",    shift: "Pagi",   kontak: "081234567890" },
  { id_petugas: "P002", nama_petugas: "Siti Aminah",     shift: "Siang",  kontak: "081234567891" },
  { id_petugas: "P003", nama_petugas: "Andi Wijaya",     shift: "Malam",  kontak: "081234567892" },
  { id_petugas: "P004", nama_petugas: "Dewi Lestari",    shift: "Pagi",   kontak: "081234567893" },
  { id_petugas: "P005", nama_petugas: "Eko Prasetyo",    shift: "Siang",  kontak: "081234567894" },
  { id_petugas: "P006", nama_petugas: "Fitri Handayani", shift: "Malam",  kontak: "081234567895" },
  { id_petugas: "P007", nama_petugas: "Galih Purnomo",   shift: "Pagi",   kontak: "081234567896" },
  { id_petugas: "P008", nama_petugas: "Hana Kusuma",     shift: "Siang",  kontak: "081234567897" },
  { id_petugas: "P009", nama_petugas: "Irfan Maulana",   shift: "Malam",  kontak: "081234567898" },
  { id_petugas: "P010", nama_petugas: "Joko Susilo",     shift: "Pagi",   kontak: "081234567899" },
  { id_petugas: "P011", nama_petugas: "Kartini Rahayu",  shift: "Siang",  kontak: "081234567900" },
  { id_petugas: "P012", nama_petugas: "Lukman Hakim",    shift: "Malam",  kontak: "081234567901" },
  { id_petugas: "P013", nama_petugas: "Maya Sari",       shift: "Pagi",   kontak: "081234567902" },
  { id_petugas: "P014", nama_petugas: "Nurul Hidayah",   shift: "Siang",  kontak: "081234567903" },
  { id_petugas: "P015", nama_petugas: "Oscar Pratama",   shift: "Malam",  kontak: "081234567904" },
  { id_petugas: "P016", nama_petugas: "Putri Andriani",  shift: "Pagi",   kontak: "081234567905" },
  { id_petugas: "P017", nama_petugas: "Rizki Fauzan",    shift: "Siang",  kontak: "081234567906" },
  { id_petugas: "P018", nama_petugas: "Sari Wahyuni",    shift: "Malam",  kontak: "081234567907" },
  { id_petugas: "P019", nama_petugas: "Tono Hartono",    shift: "Pagi",   kontak: "081234567908" },
  { id_petugas: "P020", nama_petugas: "Umar Bakri",      shift: "Siang",  kontak: "081234567909" },
]);
print("✅ petugas: " + db.petugas.countDocuments() + " dokumen");

// ============================================================
// 2. KENDARAAN (kendaraan terdaftar sebagai member/VIP)
//    Kendaraan reguler tidak perlu didaftar di sini —
//    mereka langsung masuk via transaksi_parkir
// ============================================================
db.kendaraan.drop();
db.kendaraan.insertMany([
  {
    no_plat: "B 1234 BS",
    jenis: "Mobil",
    status_member: "VIP",
    nama_pemilik: "Ahmad Fauzi",
    kontak_pemilik: "081111000001",
    tgl_daftar: new Date("2025-01-10")
  },
  {
    no_plat: "B 5678 CD",
    jenis: "Mobil",
    status_member: "Member",
    nama_pemilik: "Rina Pertiwi",
    kontak_pemilik: "081111000002",
    tgl_daftar: new Date("2025-02-15")
  },
  {
    no_plat: "D 2345 EF",
    jenis: "Motor",
    status_member: "Member",
    nama_pemilik: "Bagas Wicaksono",
    kontak_pemilik: "081111000003",
    tgl_daftar: new Date("2025-03-01")
  },
  {
    no_plat: "H 8888 ZZ",
    jenis: "Motor",
    status_member: "VIP",
    nama_pemilik: "Citra Dewi",
    kontak_pemilik: "081111000004",
    tgl_daftar: new Date("2025-01-20")
  },
  {
    no_plat: "B 9999 AA",
    jenis: "Mobil",
    status_member: "Member",
    nama_pemilik: "Dani Setiawan",
    kontak_pemilik: "081111000005",
    tgl_daftar: new Date("2025-04-05")
  },
  {
    no_plat: "F 4321 GH",
    jenis: "Mobil",
    status_member: "VIP",
    nama_pemilik: "Erna Sulistya",
    kontak_pemilik: "081111000006",
    tgl_daftar: new Date("2025-02-28")
  },
  {
    no_plat: "D 7654 IJ",
    jenis: "Motor",
    status_member: "Member",
    nama_pemilik: "Fajar Nugroho",
    kontak_pemilik: "081111000007",
    tgl_daftar: new Date("2025-03-18")
  },
  {
    no_plat: "B 1111 KK",
    jenis: "Mobil",
    status_member: "Member",
    nama_pemilik: "Gita Maharani",
    kontak_pemilik: "081111000008",
    tgl_daftar: new Date("2025-05-10")
  },
  {
    no_plat: "E 2222 LL",
    jenis: "Motor",
    status_member: "VIP",
    nama_pemilik: "Hendra Kusuma",
    kontak_pemilik: "081111000009",
    tgl_daftar: new Date("2025-01-05")
  },
  {
    no_plat: "B 3333 MM",
    jenis: "Mobil",
    status_member: "Member",
    nama_pemilik: "Indah Lestari",
    kontak_pemilik: "081111000010",
    tgl_daftar: new Date("2025-06-01")
  },
]);
print("✅ kendaraan: " + db.kendaraan.countDocuments() + " dokumen");

// ============================================================
// 3. TARIF_PARKIR
// ============================================================
db.tarif_parkir.drop();
db.tarif_parkir.insertMany([
  {
    id_tarif: "T001",
    jenis_kendaraan: "Mobil",
    status_member: "Reguler",
    tarif_masuk: 3000,
    tarif_per_jam: 5000,
    keterangan: "Tarif normal mobil non-member"
  },
  {
    id_tarif: "T002",
    jenis_kendaraan: "Mobil",
    status_member: "Member",
    tarif_masuk: 0,
    tarif_per_jam: 3000,
    keterangan: "Diskon 40% untuk member mobil"
  },
  {
    id_tarif: "T003",
    jenis_kendaraan: "Mobil",
    status_member: "VIP",
    tarif_masuk: 0,
    tarif_per_jam: 0,
    keterangan: "Gratis untuk VIP mobil (max 8 jam/hari)"
  },
  {
    id_tarif: "T004",
    jenis_kendaraan: "Motor",
    status_member: "Reguler",
    tarif_masuk: 2000,
    tarif_per_jam: 2000,
    keterangan: "Tarif normal motor non-member"
  },
  {
    id_tarif: "T005",
    jenis_kendaraan: "Motor",
    status_member: "Member",
    tarif_masuk: 0,
    tarif_per_jam: 1000,
    keterangan: "Diskon 50% untuk member motor"
  },
  {
    id_tarif: "T006",
    jenis_kendaraan: "Motor",
    status_member: "VIP",
    tarif_masuk: 0,
    tarif_per_jam: 0,
    keterangan: "Gratis untuk VIP motor (max 8 jam/hari)"
  },
]);
print("✅ tarif_parkir: " + db.tarif_parkir.countDocuments() + " dokumen");

// ============================================================
// 4. SLOT_PARKIR
// ============================================================
db.slot_parkir.drop();

const slots = [];

// Lantai B1 - Mobil (A01-A20)
for (let i = 1; i <= 20; i++) {
  slots.push({
    kode_slot: "A" + String(i).padStart(2, "0"),
    lantai: "B1",
    jenis: "Mobil",
    status: i <= 14 ? "Tersedia" : "Terisi"
  });
}

// Lantai B2 - Mobil (B01-B20)
for (let i = 1; i <= 20; i++) {
  slots.push({
    kode_slot: "B" + String(i).padStart(2, "0"),
    lantai: "B2",
    jenis: "Mobil",
    status: i <= 17 ? "Tersedia" : "Terisi"
  });
}

// Lantai B1 - Motor (M01-M30)
for (let i = 1; i <= 30; i++) {
  slots.push({
    kode_slot: "M" + String(i).padStart(2, "0"),
    lantai: "B1",
    jenis: "Motor",
    status: i <= 22 ? "Tersedia" : "Terisi"
  });
}

db.slot_parkir.insertMany(slots);
print("✅ slot_parkir: " + db.slot_parkir.countDocuments() + " dokumen");

// ============================================================
// 5. TRANSAKSI_PARKIR (20 transaksi, campuran selesai & aktif)
// ============================================================
db.transaksi_parkir.drop();
db.transaksi_parkir.insertMany([
  {
    no_transaksi: "TRX-001",
    no_plat: "B 1234 BS",
    jenis_kendaraan: "Mobil",
    status_member: "VIP",
    kode_slot: "A01",
    id_petugas_masuk: "P001",
    nama_petugas_masuk: "Budi Santoso",
    waktu_masuk: new Date("2026-06-21T07:00:00"),
    waktu_keluar: new Date("2026-06-21T09:30:00"),
    durasi_menit: 150,
    biaya: 0,
    status_bayar: "Lunas",
    id_petugas_keluar: "P002",
    nama_petugas_keluar: "Siti Aminah",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-002",
    no_plat: "D 9876 XY",
    jenis_kendaraan: "Motor",
    status_member: "Reguler",
    kode_slot: "M03",
    id_petugas_masuk: "P002",
    nama_petugas_masuk: "Siti Aminah",
    waktu_masuk: new Date("2026-06-21T08:15:00"),
    waktu_keluar: new Date("2026-06-21T10:15:00"),
    durasi_menit: 120,
    biaya: 6000,
    status_bayar: "Lunas",
    id_petugas_keluar: "P004",
    nama_petugas_keluar: "Dewi Lestari",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-003",
    no_plat: "B 5678 CD",
    jenis_kendaraan: "Mobil",
    status_member: "Member",
    kode_slot: "A02",
    id_petugas_masuk: "P003",
    nama_petugas_masuk: "Andi Wijaya",
    waktu_masuk: new Date("2026-06-21T09:00:00"),
    waktu_keluar: new Date("2026-06-21T12:00:00"),
    durasi_menit: 180,
    biaya: 9000,
    status_bayar: "Lunas",
    id_petugas_keluar: "P005",
    nama_petugas_keluar: "Eko Prasetyo",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-004",
    no_plat: "F 1122 AB",
    jenis_kendaraan: "Mobil",
    status_member: "Reguler",
    kode_slot: "B01",
    id_petugas_masuk: "P001",
    nama_petugas_masuk: "Budi Santoso",
    waktu_masuk: new Date("2026-06-21T10:30:00"),
    waktu_keluar: null,
    durasi_menit: null,
    biaya: null,
    status_bayar: "Belum",
    id_petugas_keluar: null,
    nama_petugas_keluar: null,
    status_transaksi: "Aktif"
  },
  {
    no_transaksi: "TRX-005",
    no_plat: "H 8888 ZZ",
    jenis_kendaraan: "Motor",
    status_member: "VIP",
    kode_slot: "M10",
    id_petugas_masuk: "P004",
    nama_petugas_masuk: "Dewi Lestari",
    waktu_masuk: new Date("2026-06-21T11:00:00"),
    waktu_keluar: null,
    durasi_menit: null,
    biaya: null,
    status_bayar: "Belum",
    id_petugas_keluar: null,
    nama_petugas_keluar: null,
    status_transaksi: "Aktif"
  },
  {
    no_transaksi: "TRX-006",
    no_plat: "D 2345 EF",
    jenis_kendaraan: "Motor",
    status_member: "Member",
    kode_slot: "M05",
    id_petugas_masuk: "P005",
    nama_petugas_masuk: "Eko Prasetyo",
    waktu_masuk: new Date("2026-06-21T07:45:00"),
    waktu_keluar: new Date("2026-06-21T11:45:00"),
    durasi_menit: 240,
    biaya: 4000,
    status_bayar: "Lunas",
    id_petugas_keluar: "P006",
    nama_petugas_keluar: "Fitri Handayani",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-007",
    no_plat: "B 7799 QR",
    jenis_kendaraan: "Mobil",
    status_member: "Reguler",
    kode_slot: "A03",
    id_petugas_masuk: "P007",
    nama_petugas_masuk: "Galih Purnomo",
    waktu_masuk: new Date("2026-06-21T06:30:00"),
    waktu_keluar: new Date("2026-06-21T08:00:00"),
    durasi_menit: 90,
    biaya: 10500,
    status_bayar: "Lunas",
    id_petugas_keluar: "P001",
    nama_petugas_keluar: "Budi Santoso",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-008",
    no_plat: "E 4444 ST",
    jenis_kendaraan: "Motor",
    status_member: "Reguler",
    kode_slot: "M07",
    id_petugas_masuk: "P008",
    nama_petugas_masuk: "Hana Kusuma",
    waktu_masuk: new Date("2026-06-21T13:00:00"),
    waktu_keluar: null,
    durasi_menit: null,
    biaya: null,
    status_bayar: "Belum",
    id_petugas_keluar: null,
    nama_petugas_keluar: null,
    status_transaksi: "Aktif"
  },
  {
    no_transaksi: "TRX-009",
    no_plat: "B 9999 AA",
    jenis_kendaraan: "Mobil",
    status_member: "Member",
    kode_slot: "B02",
    id_petugas_masuk: "P009",
    nama_petugas_masuk: "Irfan Maulana",
    waktu_masuk: new Date("2026-06-21T09:30:00"),
    waktu_keluar: new Date("2026-06-21T13:00:00"),
    durasi_menit: 210,
    biaya: 10500,
    status_bayar: "Lunas",
    id_petugas_keluar: "P010",
    nama_petugas_keluar: "Joko Susilo",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-010",
    no_plat: "G 3456 UV",
    jenis_kendaraan: "Mobil",
    status_member: "Reguler",
    kode_slot: "A05",
    id_petugas_masuk: "P010",
    nama_petugas_masuk: "Joko Susilo",
    waktu_masuk: new Date("2026-06-21T14:00:00"),
    waktu_keluar: null,
    durasi_menit: null,
    biaya: null,
    status_bayar: "Belum",
    id_petugas_keluar: null,
    nama_petugas_keluar: null,
    status_transaksi: "Aktif"
  },
  {
    no_transaksi: "TRX-011",
    no_plat: "F 4321 GH",
    jenis_kendaraan: "Mobil",
    status_member: "VIP",
    kode_slot: "A06",
    id_petugas_masuk: "P011",
    nama_petugas_masuk: "Kartini Rahayu",
    waktu_masuk: new Date("2026-06-21T10:00:00"),
    waktu_keluar: new Date("2026-06-21T14:30:00"),
    durasi_menit: 270,
    biaya: 0,
    status_bayar: "Lunas",
    id_petugas_keluar: "P012",
    nama_petugas_keluar: "Lukman Hakim",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-012",
    no_plat: "H 5555 WX",
    jenis_kendaraan: "Motor",
    status_member: "Reguler",
    kode_slot: "M12",
    id_petugas_masuk: "P013",
    nama_petugas_masuk: "Maya Sari",
    waktu_masuk: new Date("2026-06-21T12:30:00"),
    waktu_keluar: new Date("2026-06-21T15:00:00"),
    durasi_menit: 150,
    biaya: 7000,
    status_bayar: "Lunas",
    id_petugas_keluar: "P014",
    nama_petugas_keluar: "Nurul Hidayah",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-013",
    no_plat: "D 7654 IJ",
    jenis_kendaraan: "Motor",
    status_member: "Member",
    kode_slot: "M15",
    id_petugas_masuk: "P015",
    nama_petugas_masuk: "Oscar Pratama",
    waktu_masuk: new Date("2026-06-21T15:30:00"),
    waktu_keluar: null,
    durasi_menit: null,
    biaya: null,
    status_bayar: "Belum",
    id_petugas_keluar: null,
    nama_petugas_keluar: null,
    status_transaksi: "Aktif"
  },
  {
    no_transaksi: "TRX-014",
    no_plat: "B 2468 YZ",
    jenis_kendaraan: "Mobil",
    status_member: "Reguler",
    kode_slot: "B05",
    id_petugas_masuk: "P016",
    nama_petugas_masuk: "Putri Andriani",
    waktu_masuk: new Date("2026-06-21T07:00:00"),
    waktu_keluar: new Date("2026-06-21T11:30:00"),
    durasi_menit: 270,
    biaya: 24500,
    status_bayar: "Lunas",
    id_petugas_keluar: "P017",
    nama_petugas_keluar: "Rizki Fauzan",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-015",
    no_plat: "E 2222 LL",
    jenis_kendaraan: "Motor",
    status_member: "VIP",
    kode_slot: "M20",
    id_petugas_masuk: "P018",
    nama_petugas_masuk: "Sari Wahyuni",
    waktu_masuk: new Date("2026-06-21T16:00:00"),
    waktu_keluar: null,
    durasi_menit: null,
    biaya: null,
    status_bayar: "Belum",
    id_petugas_keluar: null,
    nama_petugas_keluar: null,
    status_transaksi: "Aktif"
  },
  {
    no_transaksi: "TRX-016",
    no_plat: "B 1111 KK",
    jenis_kendaraan: "Mobil",
    status_member: "Member",
    kode_slot: "A08",
    id_petugas_masuk: "P019",
    nama_petugas_masuk: "Tono Hartono",
    waktu_masuk: new Date("2026-06-21T11:00:00"),
    waktu_keluar: new Date("2026-06-21T14:00:00"),
    durasi_menit: 180,
    biaya: 9000,
    status_bayar: "Lunas",
    id_petugas_keluar: "P020",
    nama_petugas_keluar: "Umar Bakri",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-017",
    no_plat: "K 9900 PQ",
    jenis_kendaraan: "Mobil",
    status_member: "Reguler",
    kode_slot: "B07",
    id_petugas_masuk: "P001",
    nama_petugas_masuk: "Budi Santoso",
    waktu_masuk: new Date("2026-06-21T08:00:00"),
    waktu_keluar: new Date("2026-06-21T10:00:00"),
    durasi_menit: 120,
    biaya: 13000,
    status_bayar: "Lunas",
    id_petugas_keluar: "P003",
    nama_petugas_keluar: "Andi Wijaya",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-018",
    no_plat: "L 6677 MN",
    jenis_kendaraan: "Motor",
    status_member: "Reguler",
    kode_slot: "M25",
    id_petugas_masuk: "P002",
    nama_petugas_masuk: "Siti Aminah",
    waktu_masuk: new Date("2026-06-21T17:00:00"),
    waktu_keluar: null,
    durasi_menit: null,
    biaya: null,
    status_bayar: "Belum",
    id_petugas_keluar: null,
    nama_petugas_keluar: null,
    status_transaksi: "Aktif"
  },
  {
    no_transaksi: "TRX-019",
    no_plat: "B 3333 MM",
    jenis_kendaraan: "Mobil",
    status_member: "Member",
    kode_slot: "A10",
    id_petugas_masuk: "P004",
    nama_petugas_masuk: "Dewi Lestari",
    waktu_masuk: new Date("2026-06-21T13:30:00"),
    waktu_keluar: new Date("2026-06-21T16:30:00"),
    durasi_menit: 180,
    biaya: 9000,
    status_bayar: "Lunas",
    id_petugas_keluar: "P006",
    nama_petugas_keluar: "Fitri Handayani",
    status_transaksi: "Selesai"
  },
  {
    no_transaksi: "TRX-020",
    no_plat: "N 2211 OP",
    jenis_kendaraan: "Mobil",
    status_member: "Reguler",
    kode_slot: "B10",
    id_petugas_masuk: "P007",
    nama_petugas_masuk: "Galih Purnomo",
    waktu_masuk: new Date("2026-06-21T18:00:00"),
    waktu_keluar: null,
    durasi_menit: null,
    biaya: null,
    status_bayar: "Belum",
    id_petugas_keluar: null,
    nama_petugas_keluar: null,
    status_transaksi: "Aktif"
  },
]);
print("✅ transaksi_parkir: " + db.transaksi_parkir.countDocuments() + " dokumen");

// ============================================================
// RINGKASAN
// ============================================================
print("\n=== RINGKASAN DATABASE sistem_parkir_mall ===");
print("petugas         : " + db.petugas.countDocuments());
print("kendaraan       : " + db.kendaraan.countDocuments());
print("tarif_parkir    : " + db.tarif_parkir.countDocuments());
print("slot_parkir     : " + db.slot_parkir.countDocuments());
print("transaksi_parkir: " + db.transaksi_parkir.countDocuments());
print("=============================================");
print("✅ Selesai! Database siap digunakan.");

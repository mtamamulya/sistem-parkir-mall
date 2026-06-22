const express = require('express');
const router  = express.Router();
const TransaksiParkir = require('../models/TransaksiParkir');
const Kendaraan   = require('../models/Kendaraan');
const SlotParkir  = require('../models/SlotParkir');
const Petugas     = require('../models/Petugas');
const TarifParkir = require('../models/TarifParkir');

// GET semua transaksi — support search, filter, sort, pagination
router.get('/', async (req, res) => {
  try {
    const {
      search,                          // cari by no_plat atau no_transaksi
      status_transaksi,                // filter: Aktif | Selesai
      status_bayar,                    // filter: Lunas | Belum
      sort    = 'waktu_masuk',         // field sort
      order   = 'desc',                // asc | desc
      page    = 1,
      limit   = 10,
    } = req.query;

    const filter = {};
    if (search) {
      filter.$or = [
        { no_transaksi:       { $regex: search, $options: 'i' } },
        { 'kendaraan.no_plat':{ $regex: search, $options: 'i' } },
        { 'kendaraan.nama_pemilik': { $regex: search, $options: 'i' } },
      ];
    }
    if (status_transaksi) filter.status_transaksi = status_transaksi;
    if (status_bayar)     filter.status_bayar     = status_bayar;

    const sortObj  = { [sort]: order === 'asc' ? 1 : -1 };
    const skip     = (parseInt(page) - 1) * parseInt(limit);
    const total    = await TransaksiParkir.countDocuments(filter);
    const data     = await TransaksiParkir.find(filter)
                            .sort(sortObj)
                            .skip(skip)
                            .limit(parseInt(limit));

    res.json({
      total_data:  total,
      total_halaman: Math.ceil(total / parseInt(limit)),
      halaman:     parseInt(page),
      data,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET transaksi by ID
router.get('/:id', async (req, res) => {
  try {
    const data = await TransaksiParkir.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST kendaraan masuk — embedded document otomatis di-fetch dari collection lain
router.post('/', async (req, res) => {
  try {
    const { no_transaksi, no_plat, kode_slot, id_petugas_masuk, waktu_masuk } = req.body;

    // 1. Fetch kendaraan
    const kendaraan = await Kendaraan.findOne({ no_plat });
    if (!kendaraan) return res.status(404).json({ message: `Kendaraan ${no_plat} tidak ditemukan` });

    // 2. Fetch slot parkir
    const slot = await SlotParkir.findOne({ kode_slot });
    if (!slot) return res.status(404).json({ message: `Slot ${kode_slot} tidak ditemukan` });
    if (slot.status === 'Terisi') return res.status(400).json({ message: `Slot ${kode_slot} sudah terisi` });

    // 3. Fetch petugas masuk
    const petugas = await Petugas.findOne({ id_petugas: id_petugas_masuk });
    if (!petugas) return res.status(404).json({ message: `Petugas ${id_petugas_masuk} tidak ditemukan` });

    // 4. Bangun transaksi dengan embedded documents
    const transaksi = new TransaksiParkir({
      no_transaksi,
      kendaraan: {
        id_kendaraan_asli: kendaraan._id,
        no_plat:           kendaraan.no_plat,
        jenis:             kendaraan.jenis,
        status_member:     kendaraan.status_member,
        nama_pemilik:      kendaraan.nama_pemilik
      },
      slot: {
        kode_slot: slot.kode_slot,
        lantai:    slot.lantai,
        jenis:     slot.jenis
      },
      petugas_masuk: {
        id_petugas_asli: petugas._id,
        id_petugas:      petugas.id_petugas,
        nama:            petugas.nama_petugas,
        shift:           petugas.shift
      },
      waktu_masuk: waktu_masuk || new Date()
    });

    // 5. Tandai slot Terisi
    await SlotParkir.findByIdAndUpdate(slot._id, { status: 'Terisi' });

    const saved = await transaksi.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update transaksi (termasuk proses keluar)
router.put('/:id', async (req, res) => {
  try {
    const existing = await TransaksiParkir.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Transaksi tidak ditemukan' });

    const update = {};

    // ── Proses keluar ─────────────────────────────────────────────────────────
    if (req.body.waktu_keluar && !existing.waktu_keluar) {
      const masuk  = new Date(existing.waktu_masuk);
      const keluar = new Date(req.body.waktu_keluar);
      const durasi = Math.ceil((keluar - masuk) / 60000); // menit

      // Hitung biaya berdasarkan tarif embedded kendaraan
      const tarif = await TarifParkir.findOne({
        jenis_kendaraan: existing.kendaraan.jenis,
        status_member:   existing.kendaraan.status_member
      });
      const jam   = Math.ceil(durasi / 60);
      const biaya = tarif ? tarif.tarif_masuk + (jam * tarif.tarif_per_jam) : 0;

      update.waktu_keluar    = keluar;
      update.durasi_menit    = durasi;
      update.biaya           = biaya;
      update.status_bayar    = 'Lunas';
      update.status_transaksi= 'Selesai';

      // Embed petugas keluar jika dikirim
      if (req.body.id_petugas_keluar) {
        const pk = await Petugas.findOne({ id_petugas: req.body.id_petugas_keluar });
        update.petugas_keluar = pk ? {
          id_petugas_asli: pk._id,
          id_petugas:      pk.id_petugas,
          nama:            pk.nama_petugas,
          shift:           pk.shift
        } : { id_petugas: req.body.id_petugas_keluar, nama: req.body.id_petugas_keluar };
      }

      // Bebaskan slot
      await SlotParkir.findOneAndUpdate(
        { kode_slot: existing.slot.kode_slot },
        { status: 'Tersedia' }
      );
    }

    // ── Update field lain (jika bukan proses keluar) ──────────────────────────
    const allowed = ['no_transaksi', 'status_transaksi', 'status_bayar'];
    allowed.forEach(f => { if (req.body[f] !== undefined) update[f] = req.body[f]; });

    const updated = await TransaksiParkir.findByIdAndUpdate(
      req.params.id, { $set: update }, { new: true, runValidators: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE transaksi
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await TransaksiParkir.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
    if (deleted.status_transaksi === 'Aktif' && deleted.slot?.kode_slot) {
      await SlotParkir.findOneAndUpdate(
        { kode_slot: deleted.slot.kode_slot },
        { status: 'Tersedia' }
      );
    }
    res.json({ message: 'Transaksi berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

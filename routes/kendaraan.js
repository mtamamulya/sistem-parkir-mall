const express = require('express');
const router = express.Router();
const Kendaraan = require('../models/Kendaraan');

// GET semua kendaraan
router.get('/', async (req, res) => {
  try {
    const data = await Kendaraan.find().sort({ tgl_daftar: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET kendaraan by ID
router.get('/:id', async (req, res) => {
  try {
    const data = await Kendaraan.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Kendaraan tidak ditemukan' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST tambah kendaraan
router.post('/', async (req, res) => {
  try {
    const data = new Kendaraan(req.body);
    const saved = await data.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update kendaraan
router.put('/:id', async (req, res) => {
  try {
    const updated = await Kendaraan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Kendaraan tidak ditemukan' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE kendaraan
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Kendaraan.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Kendaraan tidak ditemukan' });
    res.json({ message: 'Kendaraan berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const SlotParkir = require('../models/SlotParkir');

// GET semua slot
router.get('/', async (req, res) => {
  try {
    const data = await SlotParkir.find().sort({ lantai: 1, kode_slot: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET slot by ID
router.get('/:id', async (req, res) => {
  try {
    const data = await SlotParkir.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Slot tidak ditemukan' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST tambah slot
router.post('/', async (req, res) => {
  try {
    const data = new SlotParkir(req.body);
    const saved = await data.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update slot
router.put('/:id', async (req, res) => {
  try {
    const updated = await SlotParkir.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Slot tidak ditemukan' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE slot
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await SlotParkir.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Slot tidak ditemukan' });
    res.json({ message: 'Slot berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

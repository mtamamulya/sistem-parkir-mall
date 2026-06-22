const express = require('express');
const router = express.Router();
const Petugas = require('../models/Petugas');

// GET semua petugas
router.get('/', async (req, res) => {
  try {
    const data = await Petugas.find().sort({ id_petugas: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET petugas by ID
router.get('/:id', async (req, res) => {
  try {
    const data = await Petugas.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Petugas tidak ditemukan' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST tambah petugas
router.post('/', async (req, res) => {
  try {
    const data = new Petugas(req.body);
    const saved = await data.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update petugas
router.put('/:id', async (req, res) => {
  try {
    const updated = await Petugas.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Petugas tidak ditemukan' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE petugas
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Petugas.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Petugas tidak ditemukan' });
    res.json({ message: 'Petugas berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

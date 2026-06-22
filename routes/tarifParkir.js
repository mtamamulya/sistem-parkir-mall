const express = require('express');
const router = express.Router();
const TarifParkir = require('../models/TarifParkir');

// GET semua tarif
router.get('/', async (req, res) => {
  try {
    const data = await TarifParkir.find().sort({ id_tarif: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET tarif by ID
router.get('/:id', async (req, res) => {
  try {
    const data = await TarifParkir.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Tarif tidak ditemukan' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST tambah tarif
router.post('/', async (req, res) => {
  try {
    const data = new TarifParkir(req.body);
    const saved = await data.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update tarif
router.put('/:id', async (req, res) => {
  try {
    const updated = await TarifParkir.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Tarif tidak ditemukan' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE tarif
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await TarifParkir.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Tarif tidak ditemukan' });
    res.json({ message: 'Tarif berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

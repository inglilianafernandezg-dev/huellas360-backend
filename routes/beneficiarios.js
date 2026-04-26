const express = require('express');
const router = express.Router();
const Beneficiario = require('../models/Beneficiario');

router.get('/', async (req, res) => {
  try {
    const beneficiarios = await Beneficiario.find().populate('proyecto');
    res.json(beneficiarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener beneficiarios' });
  }
});

router.post('/', async (req, res) => {
  try {
    const beneficiario = new Beneficiario(req.body);
    await beneficiario.save();
    res.status(201).json(beneficiario);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear beneficiario', error });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const beneficiario = await Beneficiario.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(beneficiario);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar beneficiario' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Beneficiario.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Beneficiario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar beneficiario' });
  }
});

module.exports = router;
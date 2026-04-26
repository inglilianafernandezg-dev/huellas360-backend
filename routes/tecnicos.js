const express = require('express');
const router = express.Router();
const Tecnico = require('../models/Tecnico');

router.get('/', async (req, res) => {
  try {
    const tecnicos = await Tecnico.find().populate('proyecto');
    res.json(tecnicos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener técnicos' });
  }
});

router.post('/', async (req, res) => {
  try {
    const tecnico = new Tecnico(req.body);
    await tecnico.save();
    res.status(201).json(tecnico);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear técnico', error });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const tecnico = await Tecnico.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(tecnico);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar técnico' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Tecnico.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Técnico eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar técnico' });
  }
});

module.exports = router;
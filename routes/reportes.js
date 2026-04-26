const express = require('express');
const router = express.Router();
const Reporte = require('../models/Reporte');

router.get('/', async (req, res) => {
  try {
    const reportes = await Reporte.find()
      .populate('proyecto')
      .populate('evidencias');
    res.json(reportes);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener reportes' });
  }
});

router.post('/', async (req, res) => {
  try {
    const reporte = new Reporte(req.body);
    await reporte.save();
    res.status(201).json(reporte);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear reporte', error });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Reporte.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Reporte eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar reporte' });
  }
});

module.exports = router;
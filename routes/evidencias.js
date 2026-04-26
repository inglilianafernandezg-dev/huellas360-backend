const express = require('express');
const router = express.Router();
const Evidencia = require('../models/Evidencia');

router.get('/', async (req, res) => {
  try {
    const { proyecto, fechaInicio, fechaFin } = req.query;
    let filtro = {};
    if (proyecto) filtro.proyecto = proyecto;
    if (fechaInicio && fechaFin) {
      filtro.fechaCaptura = { $gte: new Date(fechaInicio), $lte: new Date(fechaFin) };
    }
    const evidencias = await Evidencia.find(filtro)
      .populate('proyecto')
      .populate('tecnico')
      .populate('beneficiario');
    res.json(evidencias);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener evidencias' });
  }
});

router.post('/', async (req, res) => {
  try {
    const evidencia = new Evidencia(req.body);
    await evidencia.save();
    res.status(201).json(evidencia);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear evidencia', error });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const evidencia = await Evidencia.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(evidencia);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar evidencia' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Evidencia.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Evidencia eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar evidencia' });
  }
});

module.exports = router;
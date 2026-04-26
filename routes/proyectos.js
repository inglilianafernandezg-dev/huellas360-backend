const express = require('express');
const router = express.Router();
const Proyecto = require('../models/Proyecto');

router.get('/', async (req, res) => {
  try {
    const proyectos = await Proyecto.find();
    res.json(proyectos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener proyectos' });
  }
});

router.post('/', async (req, res) => {
  try {
    const proyecto = new Proyecto(req.body);
    await proyecto.save();
    res.status(201).json(proyecto);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear proyecto', error });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const proyecto = await Proyecto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(proyecto);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar proyecto' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Proyecto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Proyecto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar proyecto' });
  }
});

module.exports = router;
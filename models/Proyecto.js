const mongoose = require('mongoose');

const ProyectoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  fechaInicio: { type: Date, required: true },
  fechaFin: { type: Date },
  estado: { type: String, enum: ['activo', 'cerrado'], default: 'activo' }
}, { timestamps: true });

module.exports = mongoose.model('Proyecto', ProyectoSchema);
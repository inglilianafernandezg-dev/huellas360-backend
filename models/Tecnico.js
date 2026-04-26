const mongoose = require('mongoose');

const TecnicoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  codigo: { type: String, required: true, unique: true },
  contacto: { type: String },
  proyecto: { type: mongoose.Schema.Types.ObjectId, ref: 'Proyecto' }
}, { timestamps: true });

module.exports = mongoose.model('Tecnico', TecnicoSchema);
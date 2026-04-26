const mongoose = require('mongoose');

const EvidenciaSchema = new mongoose.Schema({
  nombreArchivo: { type: String, required: true },
  fechaCaptura: { type: Date, required: true },
  tipo: { type: String, enum: ['fotografica', 'documental'], required: true },
  descripcion: { type: String },
  rutaArchivo: { type: String, required: true },
  proyecto: { type: mongoose.Schema.Types.ObjectId, ref: 'Proyecto', required: true },
  tecnico: { type: mongoose.Schema.Types.ObjectId, ref: 'Tecnico' },
  beneficiario: { type: mongoose.Schema.Types.ObjectId, ref: 'Beneficiario' }
}, { timestamps: true });

module.exports = mongoose.model('Evidencia', EvidenciaSchema);
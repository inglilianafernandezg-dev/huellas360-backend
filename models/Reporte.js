const mongoose = require('mongoose');

const ReporteSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  fecha: { type: Date, default: Date.now },
  tipoReporte: { type: String, enum: ['PDF', 'Excel'], required: true },
  proyecto: { type: mongoose.Schema.Types.ObjectId, ref: 'Proyecto', required: true },
  evidencias: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Evidencia' }]
}, { timestamps: true });

module.exports = mongoose.model('Reporte', ReporteSchema);
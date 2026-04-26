const mongoose = require('mongoose');

const BeneficiarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  documento: { type: String, required: true, unique: true },
  ubicacion: { type: String },
  proyecto: { type: mongoose.Schema.Types.ObjectId, ref: 'Proyecto' }
}, { timestamps: true });

module.exports = mongoose.model('Beneficiario', BeneficiarioSchema);
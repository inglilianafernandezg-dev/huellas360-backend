const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const conectarDB = require('./config/db');

// Configurar variables de entorno
dotenv.config();

// Conectar a MongoDB
conectarDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/proyectos', require('./routes/proyectos'));
app.use('/api/tecnicos', require('./routes/tecnicos'));
app.use('/api/beneficiarios', require('./routes/beneficiarios'));
app.use('/api/evidencias', require('./routes/evidencias'));
app.use('/api/reportes', require('./routes/reportes'));

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({ mensaje: '🐾 API Huellas 360 funcionando correctamente' });
});

// Puerto
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();

// Middleware
app.use(cors());
app.use(express.json());

// Importar rutas
const autoresRoutes = require('./routes/autores');
const postsRoutes = require('./routes/posts');

// Configuración de rutas base
app.use('/api/autores', autoresRoutes);
app.use('/api/posts', postsRoutes);

// Manejo de error 404
app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
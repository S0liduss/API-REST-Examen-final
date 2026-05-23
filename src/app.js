// Importamos dotenv al inicio para que esté disponible en todo el proyecto
require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Importamos los routers
const clientesRouter = require('./routes/clientes');
const pedidosRouter  = require('./routes/pedidos');

// Registramos las rutas
app.use('/clientes', clientesRouter);
app.use('/pedidos',  pedidosRouter);

// Ruta raíz de verificación
app.get('/', (req, res) => {
  res.json({ message: 'API Pedidos funcionando ✅' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
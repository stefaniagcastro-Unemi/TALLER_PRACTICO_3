import express from 'express';
import cors from 'cors';
import usuarioRoutes from './routes/usuario.routes.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ 
        mensaje: 'API de Usuarios - Servidor funcionando correctamente',
        version: '1.0.0'
    });
});

// Rutas
app.use('/api', usuarioRoutes);

export default app;
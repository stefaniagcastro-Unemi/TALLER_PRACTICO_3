import express from 'express';
import usuarioController from '../controllers/usuarioController.js';

const router = express.Router();

// Rutas de usuarios
router.get('/usuarios', usuarioController.listarTodos);
router.get('/usuarios/:id', usuarioController.obtenerPorId);
router.post('/usuarios', usuarioController.crear);
router.put('/usuarios/:id', usuarioController.actualizar);
router.delete('/usuarios/:id', usuarioController.eliminar);

export default router;
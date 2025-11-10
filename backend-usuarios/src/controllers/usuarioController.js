import usuarioModel from '../models/usuario.model.js';

const usuarioController = {
    // GET - Listar todos los usuarios
    listarTodos: async (req, res) => {
        try {
            const usuarios = await usuarioModel.obtenerTodos();
            res.json(usuarios);
        } catch (error) {
            console.error('Error al listar usuarios:', error);
            res.status(500).json({ error: 'Error al obtener usuarios' });
        }
    },

    // GET - Obtener usuario por ID
    obtenerPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const usuario = await usuarioModel.obtenerPorId(id);

            if (!usuario) {
                return res.status(404).json({ error: 'Usuario no encontrado' });
            }

            res.json(usuario);
        } catch (error) {
            console.error('Error al obtener usuario:', error);
            res.status(500).json({ error: 'Error al obtener usuario' });
        }
    },

    // POST - Crear usuario
    crear: async (req, res) => {
        try {
            const { nombre, correo, contraseña } = req.body;

            // Validación básica
            if (!nombre || !correo || !contraseña) {
                return res.status(400).json({ 
                    error: 'Todos los campos son obligatorios' 
                });
            }

            const nuevoUsuario = await usuarioModel.crear(nombre, correo, contraseña);

            res.status(201).json({
                mensaje: 'Usuario creado exitosamente',
                usuario: nuevoUsuario
            });
        } catch (error) {
            console.error('Error al crear usuario:', error);
            res.status(500).json({ error: 'Error al crear usuario' });
        }
    },

    // PUT - Actualizar usuario
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const { nombre, correo, contraseña } = req.body;

            // Validación básica
            if (!nombre || !correo || !contraseña) {
                return res.status(400).json({ 
                    error: 'Todos los campos son obligatorios' 
                });
            }

            const usuarioActualizado = await usuarioModel.actualizar(id, nombre, correo, contraseña);

            if (!usuarioActualizado) {
                return res.status(404).json({ error: 'Usuario no encontrado' });
            }

            res.json({
                mensaje: 'Usuario actualizado exitosamente',
                usuario: usuarioActualizado
            });
        } catch (error) {
            console.error('Error al actualizar usuario:', error);
            res.status(500).json({ error: 'Error al actualizar usuario' });
        }
    },

    // DELETE - Eliminar usuario
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const usuarioEliminado = await usuarioModel.eliminar(id);

            if (!usuarioEliminado) {
                return res.status(404).json({ error: 'Usuario no encontrado' });
            }

            res.json({
                mensaje: 'Usuario eliminado exitosamente',
                usuario: usuarioEliminado
            });
        } catch (error) {
            console.error('Error al eliminar usuario:', error);
            res.status(500).json({ error: 'Error al eliminar usuario' });
        }
    }
};

export default usuarioController;
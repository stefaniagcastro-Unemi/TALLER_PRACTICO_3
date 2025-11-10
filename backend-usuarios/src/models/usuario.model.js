import pool from '../config/database.js';

const usuarioModel = {
    // Obtener todos los usuarios
    obtenerTodos: async () => {
        const result = await pool.query('SELECT * FROM usuarios ORDER BY id');
        return result.rows;
    },

    // Obtener usuario por ID
    obtenerPorId: async (id) => {
        const result = await pool.query('SELECT * FROM usuarios WHERE id = $1', [id]);
        return result.rows[0];
    },

    // Crear usuario
    crear: async (nombre, correo, contraseña) => {
        const result = await pool.query(
            'INSERT INTO usuarios (nombre, correo, contraseña) VALUES ($1, $2, $3) RETURNING *',
            [nombre, correo, contraseña]
        );
        return result.rows[0];
    },

    // Actualizar usuario
    actualizar: async (id, nombre, correo, contraseña) => {
        const result = await pool.query(
            'UPDATE usuarios SET nombre = $1, correo = $2, contraseña = $3 WHERE id = $4 RETURNING *',
            [nombre, correo, contraseña, id]
        );
        return result.rows[0];
    },

    // Eliminar usuario
    eliminar: async (id) => {
        const result = await pool.query('DELETE FROM usuarios WHERE id = $1 RETURNING *', [id]);
        return result.rows[0];
    }
};

export default usuarioModel;
//Importamos la instancia de la clase Pool la conexion a la base de datos. 
import { pool } from '../config/pg-connect.js';
//Importamos las querys de usuarios.
import { userQueries } from '../bbdd/consultas.js';


export const UsuariosModel = {

    //--------------Recibir todos los usuarios.--------------
    async getUsuarios() {

        try {

            const query = userQueries.getUsuarios;
            const result = await pool.query(query);

            return result.rows;

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error

        }

    },


    //--------------Recibir usuarios filtrando por activo (true/false).--------------
    async getUsuariosPorActivo(activo) {

        try {

            const query = userQueries.getUsuariosPorActivo;
            const result = await pool.query(query, [activo]);

            return result.rows;

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error

        }

    },


    //--------------Recibir un usuario por id.--------------
    async getUsuarioPorId(id) {

        try {

            const query = userQueries.getUsuarioPorId
            const result = await pool.query(query, [id]);

            return result.rows[0];

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error
        }

    },


    //--------------Recibir un usuario por email (para login).--------------
    async getUsuarioPorEmail(email) {

        try {

            const query = userQueries.getUsuarioPorEmail
            const result = await pool.query(query, [email]);

            return result.rows[0];

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error

        }

    },


    //--------------Crear un usuario nuevo.--------------
    async postUsuario(role_id, email, password) {

        try {

            const query = userQueries.postUsuario;
            const values = [role_id, email, password]

            const result = await pool.query(query, values);

            return result.rows[0];

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error

        }

    },


    //--------------Actualizar un usuario (rol, email y activo).--------------
    async actualizarUsuario(role_id, email, activo, id) {

        try {

            const query = userQueries.actualizarUsuario
            const values = [role_id, email, activo, id]

            const result = await pool.query(query, values);

            return result.rows[0];

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error

        }

    },


    //--------------Cambiar la contraseña de un usuario.--------------
    async cambiarPassword(password, id) {

        try {

            const query = userQueries.cambiarPassword;
            const values = [password, id];

            const result = await pool.query(query, values);

            // rowCount: devuelve cuántas filas se cambiaron (1 si se actualiza, 0 si el id no existe)
            return result.rowCount;

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error

        }

    },


    //--------------Activar o desactivar un usuario.--------------
    async activarDesactivarUsuario(activo, id) {

        try {

            const query = userQueries.activarDesactivarUsuario;
            const values = [activo, id];

            const result = await pool.query(query, values);

            return result.rows[0];

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error

        }

    },


    //--------------Eliminar un usuario definitivamente.--------------
    async eliminarUsuarioPorId(id) {

        try {

            const query = userQueries.eliminarUsuarioPorId;
            const result = await pool.query(query, [id]);

            return result.rows[0];

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error

        }

    },

};
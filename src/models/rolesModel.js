//Importamos la instancia de la clase Pool la conexion a la base de datos 
import { pool } from '../config/pg-connect.js';
//Importamos las querys de roles
import { rolesQueries } from '../bbdd/consultas.js';


export const RolesModel = {

    //Recibir todos los roles.
    async getAllRoles() {
        
        try {

            // Obtener el texto SQL de la consulta/query.
            const query = rolesQueries.recibirRoles
            // Ejecuta la consulta en PostgreSQL.
            const result = await pool.query(query)

            //.rows es la propiedad que contendrá la fila completa
            return result.rows

        } catch (error) {

            //mandamos el error al catch del controlador
            throw error

        }
    }

};



import 'dotenv/config';
// Importamos Pool de pg para gestionar conexiones reutilizables con Postgre.
import { Pool } from 'pg';

export const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
})


// const probarConexion = async () => {
//   try {
//     const res = await pool.query('SELECT now()')
//     console.log('PostgreSQL conectado:', res.rows[0].now)
//   } catch (error) {
//     console.error('Error al conectar a PostgreSQL:', error)
//   }
// }

// probarConexion()
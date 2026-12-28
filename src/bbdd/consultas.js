// -------------------------- CONSULTAS ROLES --------------------------
export const rolesQueries = {

    recibirRoles: `SELECT * from roles`,

}


// -------------------------- CONSULTAS USUARIOS --------------------------
export const userQueries = {

    // Recibir todos los usuarios (sin contraseña).
    getUsuarios: 'SELECT id, role, email, creado_en FROM usuarios',

    //Recibir un usuario por su id (sin contraseña).
    getUsuarioPorId: 'SELECT id, role, email, creado_en FROM usuarios WHERE id = $1',

    //Recibir un usuario por su email (sin contraseña).
    getUsuarioPorEmail: 'SELECT * FROM usuarios WHERE email = $1',

    //Crear un usuario nuevo.
    postUsuario:
        'INSERT INTO usuarios (role, email, password) VALUES ($1, $2, $3) RETURNING id, email',

    //Actualizar un usuario.
    actualizarUsuario:
        'UPDATE usuarios SET role = $1, email = $2 WHERE id = $3 RETURNING id, email, role_id',

    //Cambiar la contraseña de un usuario.
    cambiarPassword: 'UPDATE usuarios SET password = $1 WHERE id = $2',

    //Eliminar un usuario por su id.
    eliminarUsuarioPorId: 'DELETE FROM usuarios WHERE id = $1',
};
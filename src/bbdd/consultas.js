// -------------------------- CONSULTAS ROLES --------------------------
export const rolesQueries = {

    // Recibir todos los roles ordenados por id.
    recibirRoles: 'SELECT id, nombre FROM roles ORDER BY id',

};


// -------------------------- CONSULTAS USUARIOS --------------------------
export const userQueries = {

    // Recibir todos los usuarios (sin contraseña), con el nombre del rol.
    getUsuarios: `
        SELECT u.id, r.nombre AS role, u.email, u.creado_en, u.activo
        FROM usuarios u
        JOIN roles r ON r.id = u.role_id
        ORDER BY u.id
    `,

    // Recibir usuarios filtrando por activo (true/false), con el nombre del rol.
    getUsuariosPorActivo: `
        SELECT u.id, r.nombre AS role, u.email, u.creado_en, u.activo
        FROM usuarios u
        JOIN roles r ON r.id = u.role_id
        WHERE u.activo = $1
        ORDER BY u.id
    `,

    // Recibir un usuario por su id (sin contraseña), con el nombre del rol.
    getUsuarioPorId: `
        SELECT u.id, r.nombre AS role, u.email, u.creado_en, u.activo
        FROM usuarios u
        JOIN roles r ON r.id = u.role_id
        WHERE u.id = $1
    `,

    // Recibir un usuario por su email (incluye password para el login).
    getUsuarioPorEmail: `
        SELECT u.id, r.nombre AS role, u.email, u.password, u.creado_en, u.activo
        FROM usuarios u
        JOIN roles r ON r.id = u.role_id
        WHERE LOWER(u.email) = LOWER($1)
    `,

    // Crear un usuario nuevo (email normalizado en minúsculas).
    postUsuario: `
        INSERT INTO usuarios (role_id, email, password)
        VALUES ($1, LOWER($2), $3)
        RETURNING id, role_id, email, creado_en, activo
    `,

    // Actualizar un usuario (rol, email y activo).
    // Si algún parámetro llega null, COALESCE mantiene el valor que ya tenía la fila (actualización parcial).
    actualizarUsuario: `
        UPDATE usuarios
        SET role_id = COALESCE($1, role_id),
            email = COALESCE(LOWER($2), email),
            activo = COALESCE($3, activo)
        WHERE id = $4
        RETURNING id, role_id, email, creado_en, activo
    `,

    // Cambiar la contraseña de un usuario.
    cambiarPassword: 'UPDATE usuarios SET password = $1 WHERE id = $2',

    // Activar o desactivar un usuario (borrado lógico).
    activarDesactivarUsuario: 'UPDATE usuarios SET activo = $1 WHERE id = $2 RETURNING id, activo',

    // Eliminar un usuario por su id (borrado real).
    eliminarUsuarioPorId: 'DELETE FROM usuarios WHERE id = $1 RETURNING id',

};

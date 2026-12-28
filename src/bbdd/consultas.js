// -------------------------- CONSULTAS ROLES --------------------------
export const rolesQueries = {
    recibirRoles: `SELECT * from roles`,

}

// -------------------------- CONSULTAS USUARIOS --------------------------
export const userQueries = {

  // Recibir todos los usuarios (sin contraseña)
  getUsuarios: 'SELECT id, role_id, email, creado_en FROM usuarios',

  getUsuarioPorId: 'SELECT id, role_id, email, creado_en FROM usuarios WHERE id = $1',

  getUsuarioPorEmail: 'SELECT * FROM usuarios WHERE email = $1',

  crearUsuario:
    'INSERT INTO usuarios (role_id, email, password) VALUES ($1, $2, $3) RETURNING id, email',

  actualizarUsuario:
    'UPDATE usuarios SET role_id = $1, email = $2 WHERE id = $3 RETURNING id, email, role_id',
    
  cambiarPassword: 'UPDATE usuarios SET password = $1 WHERE id = $2',

  eliminarUsuario: 'DELETE FROM usuarios WHERE id = $1',
};
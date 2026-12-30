import { Router } from "express";
import { activarDesactivarUsuario, actualizarUsuarioPorId, cambiarPassword, crearUsuarioNuevo, eliminarUsuario, recibirTodosLosUsuarios, recibirUsuarioPorId } from "../controllers/usuariosControllers.js";


const usuariosRouters = Router();


//------------------------Recibir todos los usuarios.------------------------
// Sin query devuelve todos; con ?activo=true o ?activo=false filtra por estado.
usuariosRouters.get('/usuarios', recibirTodosLosUsuarios);


//------------------------Recibir un usuario por su id.------------------------
usuariosRouters.get('/usuarios/:id', recibirUsuarioPorId);


//------------------------Crear un usuario nuevo.------------------------
usuariosRouters.post('/usuarios', crearUsuarioNuevo)


//------------------------Actualizar un usuario por su id.------------------------
usuariosRouters.patch('/usuarios/:id', actualizarUsuarioPorId)


//------------------------Cambiar password de usuario.------------------------
usuariosRouters.patch('/usuarios/:id/password', cambiarPassword)


//------------------------Activar o desactivar un usuario.------------------------
usuariosRouters.patch('/usuarios/:id/activo', activarDesactivarUsuario)


//------------------------Eliminar definitivamente un usuario.------------------------
usuariosRouters.delete('/usuarios/:id', eliminarUsuario)


export default usuariosRouters

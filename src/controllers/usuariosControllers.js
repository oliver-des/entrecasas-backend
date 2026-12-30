import { UsuariosModel } from '../models/usuariosModel.js';

//------------------------Controller para recibir todos los usuarios.------------------------
export const recibirTodosLosUsuarios = async (req, res) => {

    try {

        //activo='true' o 'false' en la query son strings
        const activo = req.query.activo

        let data
        let msg

        if (activo === 'true') {

            // urlBase/usuario?activo=true ---> devuelve todos los usuarios activos. 
            // Le pasamos booleano.
            data = await UsuariosModel.getUsuariosPorActivo(true)
            msg = 'Recibiendo usuarios activos.....'

        } else if (activo === 'false') {

            // urlBase/usuario?activo=false ---> devuelve todos los usuarios inactivos.
            // Le pasamos booleano.
            data = await UsuariosModel.getUsuariosPorActivo(false);
            msg = 'Recibiendo usuarios inactivos.....'

        } else {

            // urlBase/usuario ---> devuelve todos los usuarios.
            data = await UsuariosModel.getUsuarios();
            msg = 'Recibiendo usuarios.....'

        }

        res.status(200).json({
            ok: true,
            msg,
            data
        })

    } catch (error) {

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};


//------------------------Controller para recibir un usuario por su :id.------------------------
export const recibirUsuarioPorId = async (req, res) => {

    try {

        //Recogemos id
        const id = req.params.id

        const data = await UsuariosModel.getUsuarioPorId(id);

        res.status(200).json({
            ok: true,
            msg: 'Recibiendo usuario por id.....',
            data
        })

    } catch (error) {

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};


//------------------------Controller para crear un usuario nuevo.------------------------
export const crearUsuarioNuevo = async (req, res) => {

    try {

        //Recogemos role_id, email y password del body (JSON de Postman)
        const { role_id, email, password } = req.body

        const data = await UsuariosModel.postUsuario(role_id, email, password)

        res.status(201).json({
            ok: true,
            msg: 'Usuario creado correctamenete........',
            data
        })

    } catch (error) {

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};


//------------------------Controller para actualizar un usuario por su id.------------------------
export const actualizarUsuarioPorId = async (req, res) => {

    try {

        //Recogemos el id de la URL
        const { id } = req.params

        //Recogemos role_id, email y activo del body
        const { role_id, email, activo } = req.body

        const data = await UsuariosModel.actualizarUsuario(role_id, email, activo, id)

        res.status(200).json({
            ok: true,
            msg: 'Usuario actualizado correctamente......',
            data
        })

    } catch (error) {

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};


//------------------------Controller para cambiar password de usuario.------------------------
export const cambiarPassword = async (req, res) => {

    try {

        //Recogemos el id de la URL
        const { id } = req.params

        //Recogemos la password nueva del body
        const { password } = req.body

        //Devuelve cuantas filas se actualizaron (1 si existe el usuario, 0 si no)
        const data = await UsuariosModel.cambiarPassword(password, id)

        res.status(200).json({
            ok: true,
            msg: 'Contraseña actualizada correctamente......',
            data
        })

    } catch (error) {

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};


//------------------------Controller para activar o desactivar un usuario.------------------------
export const activarDesactivarUsuario = async (req, res) => {

    try {

        //Recogemos el id de la URL
        const { id } = req.params

        //Recogemos activo del body (booleano: true o false)
        const { activo } = req.body

        const data = await UsuariosModel.activarDesactivarUsuario(activo, id)

        res.status(200).json({
            ok: true,
            msg: 'Cambios realizados correctamente.',
            data
        })

    } catch (error) {

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};


//------------------------Controller para eliminar definitivamente un usuario.------------------------
export const eliminarUsuario = async (req, res) => {

    try {

        //Recogemos el id de la URL
        const { id } = req.params

        //Devuelve la fila eliminada (o undefined si no existia)
        const data = await UsuariosModel.eliminarUsuarioPorId(id)

        res.status(200).json({
            ok: true,
            msg: 'Usuario eliminado correctamente.......',
            data
        })

    } catch (error) {

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};
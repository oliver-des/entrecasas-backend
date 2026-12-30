import { UsuariosModel } from '../models/usuariosModel.js';
import { validarEmail, validarRoleId, validarPassword, validarId } from '../helpers/validaciones.js';

//------------------------Controller para recibir todos los usuarios.------------------------
export const recibirTodosLosUsuarios = async (req, res) => {

    try {

        //activo='true' o 'false' en la query son strings
        const activo = req.query.activo

        let data

        let msg

        //--------------------VALIDACIONES--------------------

        //Validamos que el filtro activo, si viene, sea 'true' o 'false'.
        if (activo !== undefined && activo !== 'true' && activo !== 'false') {

            return res.status(400).json({
                ok: false,
                msg: 'El parámetro activo debe ser true o false.'
            })

        }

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

        // Validamos que existan usuarios. Activos o inactivos también.
        if (data.length === 0) {

            let msgListaVacia = 'No hay usuarios.'

            if (activo === 'true') {

                msgListaVacia = 'No hay usuarios activos.'

            } else if (activo === 'false') {

                msgListaVacia = 'No hay usuarios inactivos.'

            }

            return res.status(404).json({
                ok: false,
                msg: msgListaVacia
            })

        }

        //--------------------RESPUESTA--------------------

        res.status(200).json({
            ok: true,
            msg,
            data
        })

    } catch (error) {

        console.error(error)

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

        //--------------------VALIDACIONES--------------------

        //Validamos que el id sea un numero entero positivo con el helper validarId.
        const idValido = validarId(id)

        if (idValido === null) {

            return res.status(400).json({
                ok: false,
                msg: 'El id es incorrecto.'
            })

        }

        //Buscamos el usuario en la base de datos.
        const data = await UsuariosModel.getUsuarioPorId(idValido);

        //Validamos que exista un usuario con ese id.
        if (!data) {

            return res.status(404).json({
                ok: false,
                msg: 'No existe ningún usuario con ese id.'
            })

        }

        //--------------------RESPUESTA--------------------

        res.status(200).json({
            ok: true,
            msg: 'Recibiendo usuario por id.....',
            data
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};


//------------------------Controller para crear un usuario nuevo.------------------------
export const crearUsuarioNuevo = async (req, res) => {

    try {

        //Recogemos role_id, email y password del body (si no hay body usamos un objeto vacio)
        const { role_id, email, password } = req.body ?? {}

        //--------------------VALIDACIONES--------------------

        //Validamos que se han recibido todos los datos necesarios
        //role_id == null porque sino coge también un 0
        if (role_id == null || !email || !password) {

            return res.status(400).json({
                ok: false,
                msg: 'Faltan datos.'
            })

        }

        //Validamos que role_id es correcto
        if (!validarRoleId(role_id)) {

            return res.status(400).json({
                ok: false,
                msg: 'El role_id es incorrecto.'
            })

        }

        //Validamos el email.
        if (!validarEmail(email)) {

            return res.status(400).json({
                ok: false,
                msg: 'Email invalido.'
            })

        }

        //Validamos la password
        if (!validarPassword(password)) {

            return res.status(400).json({
                ok: false,
                msg: 'La contraseña necesita 6 caracteres.'
            })

        }

        //--------------------RESPUESTA--------------------

        //Solo creamos usuario si todo está validado correctamente.
        //Guardamos el email (sin espacios y en minussculas).
        const data = await UsuariosModel.postUsuario(role_id, email.trim().toLowerCase(), password)

        res.status(201).json({
            ok: true,
            msg: 'Usuario creado correctamenete........',
            data
        })

    } catch (error) {

        console.error(error)

        //Comprobamos si el error es porque el email ya existe.
        if (error.code === '23505' && error.constraint === 'usuarios_email_key') {

            return res.status(409).json({
                ok: false,
                msg: 'Ya existe un usuario con ese email.'
            })

        }

        //Comprobamos si el error es porque el role_id no existe en la tabla roles.
        if (error.code === '23503') {

            return res.status(400).json({
                ok: false,
                msg: 'El role_id no existe.'
            })

        }

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};


//------------------------Controller para actualizar un usuario por su id.------------------------
export const actualizarUsuarioPorId = async (req, res) => {

    try {

        //Recogemos el id 
        const { id } = req.params

        //Recogemos role_id, email y activo del body (si no hay body usamos un objeto vacio)
        const { role_id, email, activo } = req.body ?? {}

        //--------------------VALIDACIONES--------------------

        //Validamos que el id sea un numero entero positivo.
        const idValido = validarId(id)

        if (idValido === null) {

            return res.status(400).json({
                ok: false,
                msg: 'El id es incorrecto.'
            })

        }

        //Validamos que se haya enviado al menos un campo para actualizar.
        if (role_id === undefined && email === undefined && activo === undefined) {

            return res.status(400).json({
                ok: false,
                msg: 'Debes enviar al menos un campo: role_id, email o activo.'
            })

        }

        //Validamos role_id solo si se envia desde el body.
        if (role_id !== undefined && !validarRoleId(role_id)) {

            return res.status(400).json({
                ok: false,
                msg: 'El role_id es incorrecto.'
            })

        }

        //Validamos el email solo si se envia desde el body.
        if (email !== undefined && !validarEmail(email)) {

            return res.status(400).json({
                ok: false,
                msg: 'Email invalido.'
            })

        }

        //Validamos activo solo si viene en el body.
        if (activo !== undefined && typeof activo !== 'boolean') {

            return res.status(400).json({
                ok: false,
                msg: 'El campo activo debe ser true o false.'
            })

        }

        //--------------------RESPUESTA--------------------

        //Los campos que no vengan en el body se envían como null, la consulta usa COALESCE, si recibe null, mantiene el valor que ya había en la base de datos.
        const roleIdValor = role_id === undefined ? null : role_id
        const emailValor = email === undefined ? null : email.trim().toLowerCase()
        const activoValor = activo === undefined ? null : activo

        const data = await UsuariosModel.actualizarUsuario(roleIdValor, emailValor, activoValor, idValido)

        //Validamos que exista un usuario con ese id.
        if (!data) {

            return res.status(404).json({
                ok: false,
                msg: 'No existe ningún usuario con ese id.'
            })

        }

        res.status(200).json({
            ok: true,
            msg: 'Usuario actualizado correctamente......',
            data
        })

    } catch (error) {

        console.error(error)

        //Comprobamos si el error es porque el email ya existe.
        if (error.code === '23505' && error.constraint === 'usuarios_email_key') {

            return res.status(409).json({
                ok: false,
                msg: 'Ya existe un usuario con ese email.'
            })

        }

        //Comprobamos si el error es porque el role_id no existe en la tabla roles.
        if (error.code === '23503') {

            return res.status(400).json({
                ok: false,
                msg: 'El role_id no existe.'
            })

        }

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

        //Recogemos la password nueva del body (si no hay body usamos un objeto vacio)
        const { password } = req.body ?? {}

        //--------------------VALIDACIONES--------------------

        //Validamos que el id sea un numero entero positivo.
        const idValido = validarId(id)

        if (idValido === null) {

            return res.status(400).json({
                ok: false,
                msg: 'El id es incorrecto.'
            })

        }

        //Validamos que se haya recibido la password.
        if (password == null || password === '') {

            return res.status(400).json({
                ok: false,
                msg: 'Faltan datos.'
            })

        }

        //Validamos que la password sea texto y tenga al menos 6 caracteres.
        if (!validarPassword(password)) {

            return res.status(400).json({
                ok: false,
                msg: 'La contraseña necesita al menos 6 caracteres.'
            })

        }

        //--------------------RESPUESTA--------------------

        //Devuelve cuantas filas se actualizaron (1 si existe el usuario, 0 si no)
        const data = await UsuariosModel.cambiarPassword(password, idValido)

        //Validamos que exista un usuario con ese id.
        if (data === 0) {

            return res.status(404).json({
                ok: false,
                msg: 'No existe ningún usuario con ese id.'
            })

        }

        res.status(200).json({
            ok: true,
            msg: 'Contraseña actualizada correctamente......',
            data
        })

    } catch (error) {

        console.error(error)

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
        const { activo } = req.body ?? {}

        //--------------------VALIDACIONES--------------------

        //Validamos que el id sea un numero entero positivo.
        const idValido = validarId(id)

        if (idValido === null) {

            return res.status(400).json({
                ok: false,
                msg: 'El id es incorrecto.'
            })

        }

        //Validamos que activo se haya recibido y sea un booleano.
        if (typeof activo !== 'boolean') {

            return res.status(400).json({
                ok: false,
                msg: 'El campo activo debe ser true o false.'
            })

        }

        //--------------------RESPUESTA--------------------

        const data = await UsuariosModel.activarDesactivarUsuario(activo, idValido)

        //Validamos que exista un usuario con ese id.
        if (!data) {

            return res.status(404).json({
                ok: false,
                msg: 'No existe ningún usuario con ese id.'
            })

        }

        res.status(200).json({
            ok: true,
            msg: 'Cambios realizados correctamente.',
            data
        })

    } catch (error) {

        console.error(error)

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

        //--------------------VALIDACIONES--------------------

        //Validamos que el id sea un numero entero positivo.
        const idValido = validarId(id)

        if (idValido === null) {

            return res.status(400).json({
                ok: false,
                msg: 'El id es incorrecto.'
            })

        }

        //--------------------RESPUESTA--------------------

        //Devuelve la fila eliminada (o undefined si no existia)
        const data = await UsuariosModel.eliminarUsuarioPorId(idValido)

        //Validamos que exista un usuario con ese id.
        if (!data) {

            return res.status(404).json({
                ok: false,
                msg: 'No existe ningún usuario con ese id.'
            })

        }

        res.status(200).json({
            ok: true,
            msg: 'Usuario eliminado correctamente.......',
            data
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }

};

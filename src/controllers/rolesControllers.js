import { RolesModel } from "../models/rolesModel.js"

//------------------------Controller para recibir todos los roles.------------------------
export const recibirTodosLosRoles = async (req, res) => {
    try {

        //llamada a bbdd, almacenamos en data el resultado.
        const data = await RolesModel.getAllRoles()

        res.status(200).json({
            ok: true,
            msg: 'recibiendo roles....',
            data
        })

    } catch (error) {

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador.....',
            error: error.message
        })

    }
};
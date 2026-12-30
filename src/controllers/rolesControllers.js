import { RolesModel } from "../models/rolesModel.js"

//------------------------Controller para recibir todos los roles.------------------------
export const recibirTodosLosRoles = async (req, res) => {
    try {

        //llamada a bbdd, almacenamos en data el resultado.
        const data = await RolesModel.getAllRoles()

        if (data.length === 0) {
            return res.status(404).json({
                ok: false,
                msg: 'No se encontró ningún role.'
            })
        }

        res.status(200).json({
            ok: true,
            msg: 'recibiendo roles....',
            data
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador.....',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        })

    }
};
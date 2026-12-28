export const recibirTodosLosRoles = async (req, res) => {
    try {
        //{id:'1', nombre: 'admin'}

        //llamada a bbdd
        res.status(200).json({
            ok: true,
            msg: 'recibiendo roles....'
        })

    } catch (error) {

        res.status(500).json({
            ok:false,
            msg: 'Error de servidor, pongase en contacto con el administrador.....'
        })
        
    }
}
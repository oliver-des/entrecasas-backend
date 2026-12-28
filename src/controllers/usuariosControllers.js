//Controller para recibir todos los usuarios.
export const recibirTodosLosUsuarios = async (req, res) => {
    try {
        //{id:'1', role: '1', email:'ejemplo1@gmail.com', creado_en:'fechaEjemplo', activo:true}

        //llamada a la bbdd
        res.status(200).json({
            ok: true,
            msg: 'Recibiendo todos los usuarios.....'
        })

    } catch (error) {

        res.status(500).json({
            ok: false,
            msg: 'Error de servidor, pongase en contacto con el administrador....'
        })

    }
}
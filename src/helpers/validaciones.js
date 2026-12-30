//------------------------Funciones de validación reutilizables------------------------


//------------------------VALIDACION ID------------------------
export const validarId = (id) => {

    // Validamos que solo contenga números.
    if (typeof id !== 'string' || !/^\d+$/.test(id)) {

        return null
    }

    // Convertimos el texto a número.
    const idNumero = Number(id)

    //Tiene que ser mayor que 0 y un número entero.
    if (!Number.isInteger(idNumero) || idNumero < 1) {

        return null
    }

    return idNumero

}


//------------------------VALIDACION ROLE_ID------------------------
export const validarRoleId = (role_id) => {

    //Devolvemos true o false
    return Number.isInteger(role_id) && role_id >= 1

}


//------------------------VALIDACION EMAIL------------------------
export const validarEmail = (email) => {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    //Devolvemos true o false
    return typeof email === 'string' && emailRegex.test(email.trim())

}


//------------------------VALIDACION PASSWORD------------------------
export const validarPassword = (password) => {

    //Devolvemos true o false
    return typeof password === 'string' && password.length >= 6

}

// Importamos Router de Express para crear rutas y organizarlas por separado.
import { Router } from "express";
import { recibirTodosLosRoles } from "../controllers/rolesControllers.js";

const rolesRouters = Router();

//------------------------Recibir todos los roles <urlBase>/api/v1/roles------------------------
rolesRouters.get('/roles', recibirTodosLosRoles);


export default rolesRouters;
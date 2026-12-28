import { Router } from "express";
import { recibirTodosLosUsuarios } from "../controllers/usuariosControllers.js";

const usuariosRouters = Router();

//Recibir todos los usuarios.
usuariosRouters.get('/usuarios', recibirTodosLosUsuarios);

export default usuariosRouters
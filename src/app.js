import express from 'express';
import 'dotenv/config';
import rolesRouters from './routes/rolesRouters.js';
import usuariosRouters from './routes/usuariosRouters.js';

const app = express();

const port = process.env.PORT || 3000;

app.use(express.json()); //permite recibir JSON (body de Postman)


//--------------------------MIDDLEWARE RUTAS--------------------------

//ROLES
app.use('/api/v1', rolesRouters)

//USUARIOS
app.use('/api/v1', usuariosRouters)



app.listen(port, () => { console.log(`Servidor a la escucha del puerto ${port}`) });
